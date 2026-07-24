const express = require('express');
const { state } = require('../db');
const { requireAuth } = require('../middleware/auth');

const router = express.Router();

function attendeeCount(eventId) {
  return state.rsvps.filter((r) => r.event_id === eventId && r.status === 'going').length;
}

function organiserName(userId) {
  const user = state.users.find((u) => u.id === userId);
  return user ? user.name : null;
}

function isUpcoming(event) {
  return new Date(event.start_time).getTime() >= Date.now();
}

function serialiseEvent(event) {
  return {
    ...event,
    organiser_name: organiserName(event.created_by),
    attendee_count: attendeeCount(event.id),
  };
}

router.get('/', requireAuth, (req, res) => {
  const organising = state.events
    .filter((e) => e.created_by === req.userId && isUpcoming(e))
    .sort((a, b) => new Date(a.start_time) - new Date(b.start_time))
    .map(serialiseEvent);

  const attendingIds = state.rsvps
    .filter((r) => r.user_id === req.userId && r.status === 'going')
    .map((r) => r.event_id);

  const attending = state.events
    .filter((e) => attendingIds.includes(e.id) && isUpcoming(e))
    .sort((a, b) => new Date(a.start_time) - new Date(b.start_time))
    .map(serialiseEvent);

  res.json({ organising, attending });
});

module.exports = router;
