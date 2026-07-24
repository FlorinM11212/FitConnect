import { Link } from 'react-router-dom';

function formatDateTime(iso) {
  return new Date(iso).toLocaleString(undefined, {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export default function EventCard({
  event,
  isOwner,
  isAttending,
  onJoin,
  onCancel,
  onDelete,
  busy,
}) {
  const isFull = event.capacity > 0 && event.attendee_count >= event.capacity && !isAttending;

  return (
    <article className="event-card">
      <div className="event-card__header">
        <span className="event-card__category">{event.category}</span>
        <h3>{event.title}</h3>
        <p className="event-card__meta">
          {formatDateTime(event.start_time)} · {event.location}
        </p>
        <p className="event-card__organiser">Organised by {event.organiser_name}</p>
      </div>

      {event.description && <p className="event-card__description">{event.description}</p>}

      <div className="event-card__footer">
        <span className="event-card__attendance">
          {event.attendee_count}
          {event.capacity > 0 ? ` / ${event.capacity}` : ''} going
        </span>

        <div className="event-card__actions">
          {isOwner ? (
            <>
              <Link to={`/events/${event.id}/edit`} className="btn btn--ghost btn--small">
                Edit
              </Link>
              <button
                type="button"
                className="btn btn--danger btn--small"
                disabled={busy}
                onClick={() => onDelete(event.id)}
              >
                Cancel event
              </button>
            </>
          ) : isAttending ? (
            <button
              type="button"
              className="btn btn--ghost btn--small"
              disabled={busy}
              onClick={() => onCancel(event.id)}
            >
              Cancel RSVP
            </button>
          ) : (
            <button
              type="button"
              className="btn btn--primary btn--small"
              disabled={busy || isFull}
              onClick={() => onJoin(event.id)}
            >
              {isFull ? 'Full' : 'RSVP going'}
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
