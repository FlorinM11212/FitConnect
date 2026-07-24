const assert = require('assert');
const { Given, When, Then } = require('@cucumber/cucumber');
const request = require('supertest');
const { app } = require('./00-support');

function tomorrow() {
  return new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString();
}

function uniqueEmail(prefix) {
  return `${prefix}-${Date.now()}-${Math.floor(Math.random() * 100000)}@fitconnect.test`;
}

async function ensureOrganiser(world) {
  if (!world.organiserToken) {
    const res = await request(app).post('/api/auth/register').send({
      name: 'Organiser',
      email: uniqueEmail('organiser'),
      password: 'password123',
    });
    world.organiserToken = res.body.token;
  }
  return world.organiserToken;
}

async function registerAttendee(prefix) {
  const res = await request(app).post('/api/auth/register').send({
    name: 'Attendee',
    email: uniqueEmail(prefix),
    password: 'password123',
  });
  return res.body.token;
}

async function createEvent(world, title, capacity) {
  const token = await ensureOrganiser(world);
  const res = await request(app)
    .post('/api/events')
    .set('Authorization', `Bearer ${token}`)
    .send({
      title,
      location: 'Test Venue',
      start_time: tomorrow(),
      capacity: capacity || 0,
    });
  world.events = world.events || {};
  world.events[title] = res.body.event.id;
}

Given('an organiser has created {string} with capacity {int}', async function (title, capacity) {
  await createEvent(this, title, capacity);
});

When('I RSVP as {string} to {string}', async function (status, title) {
  this.attendeeToken = await registerAttendee('main');
  this.rsvpRes = await request(app)
    .post(`/api/events/${this.events[title]}/rsvp`)
    .set('Authorization', `Bearer ${this.attendeeToken}`);
});

Then('the attendee count for {string} should be {int}', async function (title, count) {
  const token = this.attendeeToken || (await registerAttendee('check'));
  const res = await request(app)
    .get(`/api/events/${this.events[title]}`)
    .set('Authorization', `Bearer ${token}`);
  assert.strictEqual(res.body.event.attendee_count, count);
});

Given("I have RSVP'd {string} to {string}", async function (status, title) {
  await createEvent(this, title, 0);
  this.attendeeToken = await registerAttendee('cancel');
  await request(app)
    .post(`/api/events/${this.events[title]}/rsvp`)
    .set('Authorization', `Bearer ${this.attendeeToken}`);
});

When('I cancel my RSVP for {string}', async function (title) {
  this.cancelRes = await request(app)
    .delete(`/api/events/${this.events[title]}/rsvp`)
    .set('Authorization', `Bearer ${this.attendeeToken}`);
});

Given('{string} has capacity {int} and is fully booked', async function (title, capacity) {
  await createEvent(this, title, capacity);
  const firstAttendeeToken = await registerAttendee('fill');
  await request(app)
    .post(`/api/events/${this.events[title]}/rsvp`)
    .set('Authorization', `Bearer ${firstAttendeeToken}`);
});

When('another user tries to RSVP {string} to {string}', async function (status, title) {
  const token = await registerAttendee('overflow');
  this.overflowRes = await request(app)
    .post(`/api/events/${this.events[title]}/rsvp`)
    .set('Authorization', `Bearer ${token}`);
});

Then('the RSVP should be rejected as full', function () {
  assert.strictEqual(this.overflowRes.status, 409);
});
