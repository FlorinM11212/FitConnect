const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { state, save, nextId } = require('../db');
const { requireAuth, JWT_SECRET } = require('../middleware/auth');

const router = express.Router();

function isValidEmail(email) {
  return typeof email === 'string' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function publicUser(user) {
  const { password_hash, ...rest } = user;
  return rest;
}

router.post('/register', (req, res) => {
  const { name, email, password } = req.body || {};

  if (!name || !isValidEmail(email) || !password || password.length < 8) {
    return res.status(400).json({
      error: 'name, a valid email, and a password of at least 8 characters are required',
    });
  }

  const normalisedEmail = email.toLowerCase().trim();
  if (state.users.some((u) => u.email === normalisedEmail)) {
    return res.status(409).json({ error: 'An account with this email already exists' });
  }

  const user = {
    id: nextId('users'),
    name: name.trim(),
    email: normalisedEmail,
    password_hash: bcrypt.hashSync(password, 10),
    created_at: new Date().toISOString(),
  };
  state.users.push(user);
  save();

  const token = jwt.sign({ sub: user.id }, JWT_SECRET, { expiresIn: '7d' });
  res.status(201).json({ token, user: publicUser(user) });
});

router.post('/login', (req, res) => {
  const { email, password } = req.body || {};
  const normalisedEmail = (email || '').toLowerCase().trim();
  const user = state.users.find((u) => u.email === normalisedEmail);

  if (!user || !bcrypt.compareSync(password || '', user.password_hash)) {
    return res.status(401).json({ error: 'Invalid email or password' });
  }

  const token = jwt.sign({ sub: user.id }, JWT_SECRET, { expiresIn: '7d' });
  res.json({ token, user: publicUser(user) });
});

router.get('/me', requireAuth, (req, res) => {
  const user = state.users.find((u) => u.id === req.userId);
  if (!user) return res.status(404).json({ error: 'User not found' });
  res.json({ user: publicUser(user) });
});

module.exports = router;
