import { useEffect, useState } from 'react';
import { api } from '../api/client';
import EventCard from '../components/EventCard';

const CATEGORIES = ['all', 'running', 'yoga', 'hiking', 'cycling', 'strength', 'general'];

export default function EventsPage() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [busyId, setBusyId] = useState(null);
  const [category, setCategory] = useState('all');

  function load() {
    setLoading(true);
    api
      .listEvents()
      .then((data) => setEvents(data.events))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }

  useEffect(load, []);

  async function withBusy(id, action) {
    setBusyId(id);
    setError(null);
    try {
      await action();
      load();
    } catch (err) {
      setError(err.message);
    } finally {
      setBusyId(null);
    }
  }

  const visibleEvents =
    category === 'all' ? events : events.filter((e) => e.category === category);

  return (
    <div className="page">
      <div className="page__header">
        <h1>Upcoming events</h1>
        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>
              {c === 'all' ? 'All categories' : c}
            </option>
          ))}
        </select>
      </div>

      {error && <p className="form-error">{error}</p>}
      {loading && <p className="muted">Loading events…</p>}

      {!loading && visibleEvents.length === 0 && (
        <p className="muted">No upcoming events in this category yet - be the first to create one!</p>
      )}

      <div className="event-grid">
        {visibleEvents.map((event) => (
          <EventCard
            key={event.id}
            event={event}
            isOwner={event.is_owner}
            isAttending={event.is_attending}
            busy={busyId === event.id}
            onJoin={(id) => withBusy(id, () => api.joinEvent(id))}
            onCancel={(id) => withBusy(id, () => api.cancelRsvp(id))}
            onDelete={(id) => {
              if (window.confirm('Cancel this event? Attendees will be notified.')) {
                withBusy(id, () => api.deleteEvent(id));
              }
            }}
          />
        ))}
      </div>
    </div>
  );
}
