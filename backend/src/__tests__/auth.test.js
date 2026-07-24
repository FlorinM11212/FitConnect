const path = require('path');

process.env.FITCONNECT_DB = path.join(__dirname, 'tmp.auth.test.json');
process.env.JWT_SECRET = 'test-secret';

const fs = require('fs');
const request = require('supertest');
const { createApp } = require('../app');
const { reset, save } = require('../db');

const app = createApp();

beforeEach(() => {
  reset();
  save();
});

afterAll(() => {
  if (fs.existsSync(process.env.FITCONNECT_DB)) fs.unlinkSync(process.env.FITCONNECT_DB);
});

describe('POST /api/auth/register', () => {
  it('creates a new account and returns a token', async () => {
    const res = await request(app).post('/api/auth/register').send({
      name: 'Ada Lovelace',
      email: 'ada@fitconnect.test',
      password: 'password123',
    });

    expect(res.status).toBe(201);
    expect(res.body.token).toBeTruthy();
    expect(res.body.user).toMatchObject({ name: 'Ada Lovelace', email: 'ada@fitconnect.test' });
    expect(res.body.user.password_hash).toBeUndefined();
  });

  it('rejects a duplicate email', async () => {
    await request(app).post('/api/auth/register').send({
      name: 'Ada',
      email: 'dup@fitconnect.test',
      password: 'password123',
    });

    const res = await request(app).post('/api/auth/register').send({
      name: 'Someone Else',
      email: 'dup@fitconnect.test',
      password: 'password123',
    });

    expect(res.status).toBe(409);
  });

  it('rejects a weak password', async () => {
    const res = await request(app).post('/api/auth/register').send({
      name: 'Ada',
      email: 'ada2@fitconnect.test',
      password: 'short',
    });

    expect(res.status).toBe(400);
  });
});

describe('POST /api/auth/login', () => {
  it('logs in with correct credentials', async () => {
    await request(app).post('/api/auth/register').send({
      name: 'Grace Hopper',
      email: 'grace@fitconnect.test',
      password: 'password123',
    });

    const res = await request(app).post('/api/auth/login').send({
      email: 'grace@fitconnect.test',
      password: 'password123',
    });

    expect(res.status).toBe(200);
    expect(res.body.token).toBeTruthy();
  });

  it('rejects an incorrect password', async () => {
    await request(app).post('/api/auth/register').send({
      name: 'Grace Hopper',
      email: 'grace2@fitconnect.test',
      password: 'password123',
    });

    const res = await request(app).post('/api/auth/login').send({
      email: 'grace2@fitconnect.test',
      password: 'wrongpassword',
    });

    expect(res.status).toBe(401);
  });
});

describe('GET /api/auth/me', () => {
  it('requires a valid token', async () => {
    const res = await request(app).get('/api/auth/me');
    expect(res.status).toBe(401);
  });

  it('returns the authenticated user', async () => {
    const register = await request(app).post('/api/auth/register').send({
      name: 'Margaret Hamilton',
      email: 'margaret@fitconnect.test',
      password: 'password123',
    });

    const res = await request(app)
      .get('/api/auth/me')
      .set('Authorization', `Bearer ${register.body.token}`);

    expect(res.status).toBe(200);
    expect(res.body.user.email).toBe('margaret@fitconnect.test');
  });
});
