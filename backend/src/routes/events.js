const express = require('express');
const { state, save, nextId } = require('../db');
const { requireAuth } = require('../middleware/auth');
const { notify } = require('../services/notify');

const router = express.Router();

function attendeeCount(eventId) {
  return state.rsvps.filter((r) => r.event_id === eventId && r.status === 'going').length;
}

function organiserName(userId) {
  const user = state.users.find((u) => u.id === userId);
  return user ? user.name : null;
}

function serialiseEvent(event, viewerId) {
  const viewerRsvp = state.rsvps.find((r) => r.event_id === event.id && r.user_id === viewerId);
  return {
    ...event,
    organiser_name: organiserName(event.created_by),
    attendee_count: attendeeCount(event.id),
    is_owner: viewerId !== undefined && event.created_by === viewerId,
    is_attending: Boolean(viewerRsvp && viewerRsvp.status === 'going'),
  };
}

function isUpcoming(event) {
  return new Date(event.start_time).getTime() >= Date.now();
}

function validateEventPayload(body) {
  const { title, location, start_time, capacity } = body || {};
  if (!title || !location || !start_time) {
    return 'title, location and start_time are required';
  }
  if (Number.isNaN(Date.parse(start_time))) {
    return 'start_time must be a valid date/time';
  }
  if (capacity !== undefined && (Number.isNaN(Number(capacity)) || Number(capacity) < 0)) {
    return 'capacity must be a non-negative number';
  }
  return null;
}

router.get('/', requireAuth, (req, res) => {
  const events = state.events
    .filter(isUpcoming)
    .sort((a, b) => new Date(a.start_time) - new Date(b.start_time))
    .map((e) => serialiseEvent(e, req.userId));
  res.json({ events });
});

router.get('/:id', requireAuth, (req, res) => {
  const event = state.events.find((e) => e.id === Number(req.params.id));
  if (!event) return res.status(404).json({ error: 'Event not found' });
  res.json({ event: serialiseEvent(event, req.userId) });
});

router.post('/', requireAuth, (req, res) => {
  const error = validateEventPayload(req.body);
  if (error) return res.status(400).json({ error });

  const { title, description = '', category = 'general', location, start_time, capacity = 0 } = req.body;
  const now = new Date().toISOString();
  const event = {
    id: nextId('events'),
    title: title.trim(),
    description,
    category,
    location: location.trim(),
    start_time,
    capacity: Number(capacity),
    created_by: req.userId,
    created_at: now,
    updated_at: now,
  };
  state.events.push(event);
  save();

  res.status(201).json({ event: serialiseEvent(event, req.userId) });
});

router.put('/:id', requireAuth, (req, res) => {
  const event = state.events.find((e) => e.id === Number(req.params.id));
  if (!event) return res.status(404).json({ error: 'Event not found' });
  if (event.created_by !== req.userId) {
    return res.status(403).json({ error: 'Only the organiser can edit this event' });
  }

  const error = validateEventPayload(req.body);
  if (error) return res.status(400).json({ error });

  const { title, description = '', category = 'general', location, start_time, capacity = 0 } = req.body;
  Object.assign(event, {
    title: title.trim(),
    description,
    category,
    location: location.trim(),
    start_time,
    capacity: Number(capacity),
    updated_at: new Date().toISOString(),
  });
  save();

  const attendees = state.rsvps.filter((r) => r.event_id === event.id && r.status === 'going');
  attendees.forEach((r) => notify(r.user_id, `"${event.title}" was updated by the organiser.`));

  res.json({ event: serialiseEvent(event, req.userId) });
});

router.delete('/:id', requireAuth, (req, res) => {
  const event = state.events.find((e) => e.id === Number(req.params.id));
  if (!event) return res.status(404).json({ error: 'Event not found' });
  if (event.created_by !== req.userId) {
    return res.status(403).json({ error: 'Only the organiser can delete this event' });
  }

  const attendees = state.rsvps.filter((r) => r.event_id === event.id && r.status === 'going');
  state.events = state.events.filter((e) => e.id !== event.id);
  state.rsvps = state.rsvps.filter((r) => r.event_id !== event.id);
  save();

  attendees.forEach((r) => notify(r.user_id, `"${event.title}" was cancelled by the organiser.`));

  res.status(204).end();
});

router.post('/:id/rsvp', requireAuth, (req, res) => {
  const event = state.events.find((e) => e.id === Number(req.params.id));
  if (!event) return res.status(404).json({ error: 'Event not found' });

  const existing = state.rsvps.find((r) => r.event_id === event.id && r.user_id === req.userId);

  if (event.capacity > 0) {
    const going = attendeeCount(event.id);
    const alreadyGoing = existing && existing.status === 'going';
    if (going >= event.capacity && !alreadyGoing) {
      return res.status(409).json({ error: 'This event is at full capacity' });
    }
  }

  if (existing) {
    existing.status = 'going';
  } else {
    state.rsvps.push({
      id: nextId('rsvps'),
      event_id: event.id,
      user_id: req.userId,
      status: 'going',
      created_at: new Date().toISOString(),
    });
  }
  save();

  if (event.created_by !== req.userId) {
    notify(event.created_by, `Someone RSVP'd "going" to "${event.title}".`);
  }

  res.status(200).json({ event: serialiseEvent(event, req.userId) });
});

router.delete('/:id/rsvp', requireAuth, (req, res) => {
  const event = state.events.find((e) => e.id === Number(req.params.id));
  if (!event) return res.status(404).json({ error: 'Event not found' });

  const existing = state.rsvps.find((r) => r.event_id === event.id && r.user_id === req.userId);
  if (!existing) return res.status(404).json({ error: "You have not RSVP'd to this event" });

  existing.status = 'cancelled';
  save();

  res.status(200).json({ event: serialiseEvent(event, req.userId) });
});

module.exports = router;
