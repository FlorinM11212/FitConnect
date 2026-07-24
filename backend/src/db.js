const fs = require('fs');
const path = require('path');

const DB_FILE = process.env.FITCONNECT_DB || path.join(__dirname, '..', 'data', 'fitconnect.json');

const EMPTY_STATE = {
  users: [],
  events: [],
  rsvps: [],
  notifications: [],
  seq: { users: 0, events: 0, rsvps: 0, notifications: 0 },
};

function load() {
  if (fs.existsSync(DB_FILE)) {
    return JSON.parse(fs.readFileSync(DB_FILE, 'utf-8'));
  }
  return JSON.parse(JSON.stringify(EMPTY_STATE));
}

const state = load();

function save() {
  fs.mkdirSync(path.dirname(DB_FILE), { recursive: true });
  fs.writeFileSync(DB_FILE, JSON.stringify(state, null, 2));
}

function nextId(table) {
  state.seq[table] += 1;
  return state.seq[table];
}

function reset() {
  Object.assign(state, JSON.parse(JSON.stringify(EMPTY_STATE)));
}

module.exports = { state, save, nextId, reset, DB_FILE };
