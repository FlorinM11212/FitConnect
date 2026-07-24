const path = require('path');

process.env.FITCONNECT_DB = path.join(__dirname, 'tmp.notifications.test.json');
process.env.JWT_SECRET = 'test-secret';

const fs = require('fs');
const request = require('supertest');
const { createApp } = require('../app');
const { reset, save } = require('../db');

const app = createApp();

function tomorrow() {
  return new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString();
}

async function registerUser(email) {
  const res = await request(app).post('/api/auth/register').send({
    name: `User ${email}`,
    email,
    password: 'password123',
  });
  return res.body.token;
}

beforeEach(() => {
  reset();
  save();
});

afterAll(() => {
  if (fs.existsSync(process.env.FITCONNECT_DB)) fs.unlinkSync(process.env.FITCONNECT_DB);
});

describe('Notifications', () => {
  it('notifies attendees when an organiser updates an event', async () => {
    const organiserToken = await registerUser('notify-organiser@fitconnect.test');
    const attendeeToken = await registerUser('notify-attendee@fitconnect.test');

    const created = await request(app)
      .post('/api/events')
      .set('Authorization', `Bearer ${organiserToken}`)
      .send({ title: 'Bootcamp', location: 'Field 1', start_time: tomorrow() });

    await request(app)
      .post(`/api/events/${created.body.event.id}/rsvp`)
      .set('Authorization', `Bearer ${attendeeToken}`);

    await request(app)
      .put(`/api/events/${created.body.event.id}`)
      .set('Authorization', `Bearer ${organiserToken}`)
      .send({ title: 'Bootcamp - moved location', location: 'Field 2', start_time: tomorrow() });

    const res = await request(app)
      .get('/api/notifications')
      .set('Authorization', `Bearer ${attendeeToken}`);

    expect(res.status).toBe(200);
    expect(res.body.notifications.length).toBeGreaterThanOrEqual(1);
    expect(res.body.notifications[0].message).toMatch(/updated/i);
  });

  it('marks a notification as read', async () => {
    const organiserToken = await registerUser('notify-organiser2@fitconnect.test');
    const attendeeToken = await registerUser('notify-attendee2@fitconnect.test');

    const created = await request(app)
      .post('/api/events')
      .set('Authorization', `Bearer ${organiserToken}`)
      .send({ title: 'Pilates', location: 'Studio C', start_time: tomorrow() });

    await request(app)
      .post(`/api/events/${created.body.event.id}/rsvp`)
      .set('Authorization', `Bearer ${attendeeToken}`);

    await request(app)
      .delete(`/api/events/${created.body.event.id}`)
      .set('Authorization', `Bearer ${organiserToken}`);

    const list = await request(app)
      .get('/api/notifications')
      .set('Authorization', `Bearer ${attendeeToken}`);

    const notificationId = list.body.notifications[0].id;

    const markRead = await request(app)
      .post(`/api/notifications/${notificationId}/read`)
      .set('Authorization', `Bearer ${attendeeToken}`);

    expect(markRead.status).toBe(204);
  });
});
