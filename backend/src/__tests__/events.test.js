const path = require('path');

process.env.FITCONNECT_DB = path.join(__dirname, 'tmp.events.test.json');
process.env.JWT_SECRET = 'test-secret';

const fs = require('fs');
const request = require('supertest');
const { createApp } = require('../app');
const { reset, save } = require('../db');

const app = createApp();

async function registerUser(email) {
  const res = await request(app).post('/api/auth/register').send({
    name: `User ${email}`,
    email,
    password: 'password123',
  });
  return { token: res.body.token, user: res.body.user };
}

function tomorrow() {
  return new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString();
}

beforeEach(() => {
  reset();
  save();
});

afterAll(() => {
  if (fs.existsSync(process.env.FITCONNECT_DB)) fs.unlinkSync(process.env.FITCONNECT_DB);
});

describe('Event creation and editing', () => {
  it('creates an event when authenticated', async () => {
    const { token } = await registerUser('organiser@fitconnect.test');

    const res = await request(app)
      .post('/api/events')
      .set('Authorization', `Bearer ${token}`)
      .send({
        title: 'Sunrise 5K Run',
        description: 'Easy pace group run along the river.',
        category: 'running',
        location: 'Riverside Park',
        start_time: tomorrow(),
        capacity: 20,
      });

    expect(res.status).toBe(201);
    expect(res.body.event.title).toBe('Sunrise 5K Run');
    expect(res.body.event.attendee_count).toBe(0);
  });

  it('rejects event creation without required fields', async () => {
    const { token } = await registerUser('organiser2@fitconnect.test');

    const res = await request(app)
      .post('/api/events')
      .set('Authorization', `Bearer ${token}`)
      .send({ title: 'Missing fields' });

    expect(res.status).toBe(400);
  });

  it('only lets the organiser edit their event', async () => {
    const { token: organiserToken } = await registerUser('owner@fitconnect.test');
    const { token: otherToken } = await registerUser('intruder@fitconnect.test');

    const create = await request(app)
      .post('/api/events')
      .set('Authorization', `Bearer ${organiserToken}`)
      .send({ title: 'Yoga in the Park', location: 'Central Green', start_time: tomorrow() });

    const attempt = await request(app)
      .put(`/api/events/${create.body.event.id}`)
      .set('Authorization', `Bearer ${otherToken}`)
      .send({ title: 'Hijacked title', location: 'Central Green', start_time: tomorrow() });

    expect(attempt.status).toBe(403);
  });

  it('lists only upcoming events', async () => {
    const { token } = await registerUser('lister@fitconnect.test');

    await request(app)
      .post('/api/events')
      .set('Authorization', `Bearer ${token}`)
      .send({
        title: 'Past Hike',
        location: 'Old Trail',
        start_time: new Date(Date.now() - 60 * 60 * 1000).toISOString(),
      });

    await request(app)
      .post('/api/events')
      .set('Authorization', `Bearer ${token}`)
      .send({ title: 'Future Hike', location: 'New Trail', start_time: tomorrow() });

    const res = await request(app).get('/api/events').set('Authorization', `Bearer ${token}`);

    expect(res.status).toBe(200);
    expect(res.body.events).toHaveLength(1);
    expect(res.body.events[0].title).toBe('Future Hike');
  });
});

describe('RSVP system', () => {
  it('lets a user join and cancel participation', async () => {
    const { token: organiserToken } = await registerUser('rsvp-organiser@fitconnect.test');
    const { token: attendeeToken } = await registerUser('rsvp-attendee@fitconnect.test');

    const create = await request(app)
      .post('/api/events')
      .set('Authorization', `Bearer ${organiserToken}`)
      .send({ title: 'Group Hike', location: 'Hilltop', start_time: tomorrow(), capacity: 2 });

    const eventId = create.body.event.id;

    const join = await request(app)
      .post(`/api/events/${eventId}/rsvp`)
      .set('Authorization', `Bearer ${attendeeToken}`);

    expect(join.status).toBe(200);
    expect(join.body.event.attendee_count).toBe(1);

    const cancel = await request(app)
      .delete(`/api/events/${eventId}/rsvp`)
      .set('Authorization', `Bearer ${attendeeToken}`);

    expect(cancel.status).toBe(200);
    expect(cancel.body.event.attendee_count).toBe(0);
  });

  it('rejects RSVP once the event is at capacity', async () => {
    const { token: organiserToken } = await registerUser('cap-organiser@fitconnect.test');
    const { token: a1 } = await registerUser('cap-a1@fitconnect.test');
    const { token: a2 } = await registerUser('cap-a2@fitconnect.test');

    const create = await request(app)
      .post('/api/events')
      .set('Authorization', `Bearer ${organiserToken}`)
      .send({ title: 'Small Class', location: 'Studio A', start_time: tomorrow(), capacity: 1 });

    const eventId = create.body.event.id;

    await request(app)
      .post(`/api/events/${eventId}/rsvp`)
      .set('Authorization', `Bearer ${a1}`);

    const secondAttempt = await request(app)
      .post(`/api/events/${eventId}/rsvp`)
      .set('Authorization', `Bearer ${a2}`);

    expect(secondAttempt.status).toBe(409);
  });
});
