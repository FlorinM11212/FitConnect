const assert = require('assert');
const { Given, When, Then } = require('@cucumber/cucumber');
const request = require('supertest');
const { app } = require('./00-support');

Given('I am a new user with email {string}', function (email) {
  this.email = email;
});

When('I register with a valid name and password', async function () {
  this.registerRes = await request(app).post('/api/auth/register').send({
    name: 'Amy Test',
    email: this.email,
    password: 'password123',
  });
});

Then('I should receive an authentication token', function () {
  assert.strictEqual(this.registerRes.status, 201);
  assert.ok(this.registerRes.body.token);
});

Then('I should be able to log in with the same credentials', async function () {
  const res = await request(app).post('/api/auth/login').send({
    email: this.email,
    password: 'password123',
  });
  assert.strictEqual(res.status, 200);
});

Given('a user already exists with email {string}', async function (email) {
  await request(app).post('/api/auth/register').send({
    name: 'Existing User',
    email,
    password: 'password123',
  });
});

When('I try to register again with email {string}', async function (email) {
  this.dupRes = await request(app).post('/api/auth/register').send({
    name: 'Another User',
    email,
    password: 'password123',
  });
});

Then('the registration should be rejected', function () {
  assert.strictEqual(this.dupRes.status, 409);
});
