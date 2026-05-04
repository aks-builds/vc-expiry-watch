'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const path = require('path');
const { loadRevocationList } = require('../src/lib/revocation');

test('loadRevocationList auto-detects the "simple" format', () => {
  const list = loadRevocationList(path.join(__dirname, 'fixtures', 'revocation', 'revocation-list.json'));
  assert.equal(list.format, 'simple');
});

test('loadRevocationList auto-detects the StatusList2021 format', () => {
  const list = loadRevocationList(path.join(__dirname, 'fixtures', 'revocation', 'statuslist2021.json'));
  assert.equal(list.format, 'statuslist2021');
});

test('loadRevocationList handles a second StatusList2021 fixture with a different bit index', () => {
  const { checkRevocation } = require('../src/lib/revocation');
  const list = loadRevocationList(path.join(__dirname, 'fixtures', 'revocation', 'statuslist2021-alt.json'));
  const revoked = checkRevocation({ credentialStatus: { statusListIndex: '13' } }, list);
  const clean = checkRevocation({ credentialStatus: { statusListIndex: '0' } }, list);
  assert.equal(revoked.revoked, true);
  assert.equal(clean.revoked, false);
});
