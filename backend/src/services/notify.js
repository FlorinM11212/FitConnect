const { state, save, nextId } = require('../db');

function notify(userId, message) {
  state.notifications.push({
    id: nextId('notifications'),
    user_id: userId,
    message,
    is_read: false,
    created_at: new Date().toISOString(),
  });
  save();
}

module.exports = { notify };
