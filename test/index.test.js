'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const path = require('path');
const lib = require('../src/index');

test('src/index.js exports the full programmatic API', () => {
  for (const fn of [
    'loadCredential',
    'validateStructure',
    'validateIssuer',
    'checkExpiry',
    'loadRevocationList',
    'checkRevocation',
    'findCredentialFiles',
    'buildReport',
    'evaluateFile',
  ]) {
    assert.equal(typeof lib[fn], 'function', `${fn} should be a function`);
  }
});

test('library API can evaluate a fixture end-to-end', () => {
  const file = path.join(__dirname, 'fixtures', 'valid', 'valid-credential.json');
  const result = lib.evaluateFile(file, { now: new Date('2025-09-01T00:00:00Z') });
  assert.equal(result.status, 'valid');
});

test('library API buildReport matches CLI-level behavior for a mixed fixture set', () => {
  const path = require('path');
  const files = [
    path.join(__dirname, 'fixtures', 'valid', 'valid-credential.json'),
    path.join(__dirname, 'fixtures', 'expired', 'expired-credential.json'),
  ];
  const report = lib.buildReport(files, { now: new Date('2025-09-01T00:00:00Z') });
  assert.equal(report.summary.total, 2);
  assert.equal(report.summary.valid, 1);
  assert.equal(report.summary.expired, 1);
});
