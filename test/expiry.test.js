'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const path = require('path');
const { loadCredential } = require('../src/lib/parse');
const { checkExpiry } = require('../src/lib/expiry');

const NOW = new Date('2025-09-01T00:00:00Z');

test('checkExpiry flags an expired credential', () => {
  const file = path.join(__dirname, 'fixtures', 'expired', 'expired-credential.json');
  const { document } = loadCredential(file);
  const result = checkExpiry(document, { now: NOW });
  assert.equal(result.status, 'expired');
});

test('checkExpiry flags a valid credential', () => {
  const file = path.join(__dirname, 'fixtures', 'valid', 'valid-credential.json');
  const { document } = loadCredential(file);
  const result = checkExpiry(document, { now: NOW });
  assert.equal(result.status, 'valid');
});

test('checkExpiry flags an upcoming expiry within the default 30-day window', () => {
  const file = path.join(__dirname, 'fixtures', 'upcoming', 'upcoming-credential.json');
  const { document } = loadCredential(file);
  const result = checkExpiry(document, { now: NOW });
  assert.equal(result.status, 'upcoming');
});

test('checkExpiry reports no-expiry when expirationDate is absent', () => {
  const file = path.join(__dirname, 'fixtures', 'no-expiry', 'no-expiry-credential.json');
  const { document } = loadCredential(file);
  const result = checkExpiry(document, { now: NOW });
  assert.equal(result.status, 'no-expiry');
});

test('checkExpiry supports a numeric JWT exp claim', () => {
  const result = checkExpiry({ exp: Math.floor(NOW.getTime() / 1000) + 3600 }, { now: NOW });
  assert.equal(result.status, 'upcoming');
});
