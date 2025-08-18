'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const path = require('path');
const { buildReport } = require('../src/lib/report');

const NOW = new Date('2025-09-01T00:00:00Z');

test('buildReport summarizes multiple credential files', () => {
  const files = [
    path.join(__dirname, 'fixtures', 'valid', 'valid-credential.json'),
    path.join(__dirname, 'fixtures', 'expired', 'expired-credential.json'),
  ];
  const report = buildReport(files, { now: NOW });
  assert.equal(report.summary.total, 2);
  assert.equal(report.summary.valid, 1);
  assert.equal(report.summary.expired, 1);
});
