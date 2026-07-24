import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api/client';
import { useAuth } from '../context/AuthContext';
import EventCard from '../components/EventCard';

export default function DashboardPage() {
  const { user } = useAuth();
  const [data, setData] = useState({ organising: [], attending: [] });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  function load() {
    setLoading(true);
    api
      .dashboard()
      .then(setData)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }

  useEffect(load, []);

  async function handleCancelRsvp(id) {
    await api.cancelRsvp(id);
    load();
  }

  async function handleDelete(id) {
    if (window.confirm('Cancel this event? Attendees will be notified.')) {
      await api.deleteEvent(id);
      load();
    }
  }

  return (
    <div className="page">
      <h1>Welcome back, {user?.name.split(' ')[0]}</h1>

      {error && <p className="form-error">{error}</p>}
      {loading && <p className="muted">Loading your dashboard…</p>}

      {!loading && (
        <>
          <section className="dashboard-section">
            <div className="page__header">
              <h2>Sessions you're organising</h2>
              <Link to="/events/new" className="btn btn--primary btn--small">
                + New event
              </Link>
            </div>
            {data.organising.length === 0 ? (
              <p className="muted">You're not organising any upcoming sessions yet.</p>
            ) : (
              <div className="event-grid">
                {data.organising.map((event) => (
                  <EventCard
                    key={event.id}
                    event={event}
                    isOwner
                    onDelete={handleDelete}
                  />
                ))}
              </div>
            )}
          </section>

          <section className="dashboard-section">
            <h2>Sessions you're attending</h2>
            {data.attending.length === 0 ? (
              <p className="muted">
                You haven't RSVP'd to anything yet. <Link to="/events">Browse events</Link>.
              </p>
            ) : (
              <div className="event-grid">
                {data.attending.map((event) => (
                  <EventCard
                    key={event.id}
                    event={event}
                    isAttending
                    onCancel={handleCancelRsvp}
                  />
                ))}
              </div>
            )}
          </section>
        </>
      )}
    </div>
  );
}
