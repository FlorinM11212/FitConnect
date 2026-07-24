const express = require('express');
const { state, save } = require('../db');
const { requireAuth } = require('../middleware/auth');

const router = express.Router();

router.get('/', requireAuth, (req, res) => {
  const notifications = state.notifications
    .filter((n) => n.user_id === req.userId)
    .sort((a, b) => new Date(b.created_at) - new Date(a.created_at))
    .slice(0, 50);
  res.json({ notifications });
});

router.post('/:id/read', requireAuth, (req, res) => {
  const notification = state.notifications.find(
    (n) => n.id === Number(req.params.id) && n.user_id === req.userId
  );
  if (!notification) return res.status(404).json({ error: 'Notification not found' });
  notification.is_read = true;
  save();
  res.status(204).end();
});

module.exports = router;
