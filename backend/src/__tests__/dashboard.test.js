const path = require('path');

process.env.FITCONNECT_DB = path.join(__dirname, 'tmp.dashboard.test.json');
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

describe('GET /api/dashboard', () => {
  it('separates organising vs attending upcoming sessions', async () => {
    const organiserToken = await registerUser('dash-organiser@fitconnect.test');
    const attendeeToken = await registerUser('dash-attendee@fitconnect.test');

    const created = await request(app)
      .post('/api/events')
      .set('Authorization', `Bearer ${organiserToken}`)
      .send({ title: 'Spin Class', location: 'Studio B', start_time: tomorrow() });

    await request(app)
      .post(`/api/events/${created.body.event.id}/rsvp`)
      .set('Authorization', `Bearer ${attendeeToken}`);

    const organiserDash = await request(app)
      .get('/api/dashboard')
      .set('Authorization', `Bearer ${organiserToken}`);

    const attendeeDash = await request(app)
      .get('/api/dashboard')
      .set('Authorization', `Bearer ${attendeeToken}`);

    expect(organiserDash.body.organising).toHaveLength(1);
    expect(organiserDash.body.attending).toHaveLength(0);

    expect(attendeeDash.body.organising).toHaveLength(0);
    expect(attendeeDash.body.attending).toHaveLength(1);
  });
});
