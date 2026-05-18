'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const path = require('path');
const { loadRevocationList } = require('../src/lib/revocation');
const { buildReport } = require('../src/lib/report');

const NOW = new Date('2025-09-01T00:00:00Z');

test('end-to-end: expiry + structure + revocation combine into one status per file', () => {
  const files = [
    path.join(__dirname, 'fixtures', 'valid', 'valid-credential.json'),
    path.join(__dirname, 'fixtures', 'expired', 'expired-credential.json'),
    path.join(__dirname, 'fixtures', 'invalid', 'missing-fields-credential.json'),
  ];
  const report = buildReport(files, { now: NOW });
  const byFile = Object.fromEntries(report.results.map((r) => [path.basename(r.file), r.status]));
  assert.equal(byFile['valid-credential.json'], 'valid');
  assert.equal(byFile['expired-credential.json'], 'expired');
  assert.equal(byFile['missing-fields-credential.json'], 'invalid');
});

test('end-to-end: a revoked-and-expired credential is reported as revoked', () => {
  const list = loadRevocationList(path.join(__dirname, 'fixtures', 'combined', 'revocation-list.json'));
  const files = [path.join(__dirname, 'fixtures', 'combined', 'revoked-and-expired-credential.json')];
  const report = buildReport(files, { now: NOW, revocationList: list });
  assert.equal(report.results[0].status, 'revoked');
});

test('end-to-end: buildReport summary counts match the sorted results', () => {
  const files = [
    path.join(__dirname, 'fixtures', 'valid', 'valid-credential.json'),
    path.join(__dirname, 'fixtures', 'upcoming', 'upcoming-credential.json'),
    path.join(__dirname, 'fixtures', 'no-expiry', 'no-expiry-credential.json'),
  ];
  const report = buildReport(files, { now: NOW });
  assert.equal(report.summary.valid, 1);
  assert.equal(report.summary.upcoming, 1);
  assert.equal(report.summary['no-expiry'], 1);
  assert.equal(report.summary.total, 3);
});
