import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { api } from '../api/client';

const CATEGORIES = ['general', 'running', 'yoga', 'hiking', 'cycling', 'strength'];

function toLocalInputValue(iso) {
  if (!iso) return '';
  const date = new Date(iso);
  const offset = date.getTimezoneOffset();
  const local = new Date(date.getTime() - offset * 60000);
  return local.toISOString().slice(0, 16);
}

export default function EventFormPage() {
  const { id } = useParams();
  const isEditing = Boolean(id);
  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: '',
    description: '',
    category: 'general',
    location: '',
    start_time: '',
    capacity: 0,
  });
  const [loading, setLoading] = useState(isEditing);
  const [error, setError] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!isEditing) return;
    api
      .getEvent(id)
      .then((data) => {
        const event = data.event;
        setForm({
          title: event.title,
          description: event.description || '',
          category: event.category,
          location: event.location,
          start_time: toLocalInputValue(event.start_time),
          capacity: event.capacity,
        });
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [id, isEditing]);

  async function handleSubmit(event) {
    event.preventDefault();
    setError(null);
    setSubmitting(true);

    const payload = {
      ...form,
      start_time: new Date(form.start_time).toISOString(),
      capacity: Number(form.capacity) || 0,
    };

    try {
      if (isEditing) {
        await api.updateEvent(id, payload);
      } else {
        await api.createEvent(payload);
      }
      navigate('/events');
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  if (loading) return <div className="page">Loading…</div>;

  return (
    <div className="page page--narrow">
      <h1>{isEditing ? 'Edit event' : 'Create a new event'}</h1>

      <form className="card-form" onSubmit={handleSubmit}>
        {error && <p className="form-error">{error}</p>}

        <label htmlFor="title">Title</label>
        <input
          id="title"
          required
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
        />

        <label htmlFor="category">Category</label>
        <select
          id="category"
          value={form.category}
          onChange={(e) => setForm({ ...form, category: e.target.value })}
        >
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>

        <label htmlFor="location">Location</label>
        <input
          id="location"
          required
          value={form.location}
          onChange={(e) => setForm({ ...form, location: e.target.value })}
        />

        <label htmlFor="start_time">Date &amp; time</label>
        <input
          id="start_time"
          type="datetime-local"
          required
          value={form.start_time}
          onChange={(e) => setForm({ ...form, start_time: e.target.value })}
        />

        <label htmlFor="capacity">Capacity (0 = unlimited)</label>
        <input
          id="capacity"
          type="number"
          min="0"
          value={form.capacity}
          onChange={(e) => setForm({ ...form, capacity: e.target.value })}
        />

        <label htmlFor="description">Description</label>
        <textarea
          id="description"
          rows={4}
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
        />

        <div className="card-form__actions">
          <button type="submit" className="btn btn--primary" disabled={submitting}>
            {submitting ? 'Saving…' : isEditing ? 'Save changes' : 'Create event'}
          </button>
        </div>
      </form>
    </div>
  );
}
