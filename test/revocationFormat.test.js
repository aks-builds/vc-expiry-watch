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
