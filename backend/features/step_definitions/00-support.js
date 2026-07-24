const path = require('path');

process.env.FITCONNECT_DB = path.join(__dirname, '..', '..', 'data', 'fitconnect.bdd.json');
process.env.JWT_SECRET = 'bdd-test-secret';

const { Before } = require('@cucumber/cucumber');
const { createApp } = require('../../src/app');
const { reset, save } = require('../../src/db');

const app = createApp();

Before(function () {
  reset();
  save();
});

module.exports = { app };
