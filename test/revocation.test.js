'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const path = require('path');
const { loadCredential } = require('../src/lib/parse');
const { loadRevocationList, checkRevocation } = require('../src/lib/revocation');

test('checkRevocation flags a credential present in the simple revoked list', () => {
  const list = loadRevocationList(path.join(__dirname, 'fixtures', 'revocation', 'revocation-list.json'));
  const { document } = loadCredential(path.join(__dirname, 'fixtures', 'revoked', 'revoked-credential.json'));
  const result = checkRevocation(document, list);
  assert.equal(result.checked, true);
  assert.equal(result.revoked, true);
});

test('checkRevocation passes a credential not in the list', () => {
  const list = loadRevocationList(path.join(__dirname, 'fixtures', 'revocation', 'revocation-list.json'));
  const { document } = loadCredential(path.join(__dirname, 'fixtures', 'valid', 'valid-credential.json'));
  const result = checkRevocation(document, list);
  assert.equal(result.revoked, false);
});

test('checkRevocation decodes a StatusList2021 bitstring and flags a set bit', () => {
  const list = loadRevocationList(path.join(__dirname, 'fixtures', 'revocation', 'statuslist2021.json'));
  const { document } = loadCredential(path.join(__dirname, 'fixtures', 'revoked', 'revoked-by-index-credential.json'));
  const result = checkRevocation(document, list);
  assert.equal(result.checked, true);
  assert.equal(result.revoked, true);
});

test('checkRevocation raises on out-of-range statusListIndex', () => {
  const { isRevokedByIndex } = require('../src/lib/revocation');
  const list = loadRevocationList(path.join(__dirname, 'fixtures', 'revocation', 'statuslist2021.json'));
  assert.throws(() => isRevokedByIndex(list, 999), /out of range/);
});

test('loadRevocationList accepts an empty "revoked" array', () => {
  const list = loadRevocationList(path.join(__dirname, 'fixtures', 'edge', 'empty-revocation-list.json'));
  const { document } = loadCredential(path.join(__dirname, 'fixtures', 'valid', 'valid-credential.json'));
  const result = checkRevocation(document, list);
  assert.equal(result.revoked, false);
});

test('isRevokedByIndex reuses the decoded bitstring across repeated calls', () => {
  const list = loadRevocationList(path.join(__dirname, 'fixtures', 'revocation', 'statuslist2021.json'));
  const { isRevokedByIndex } = require('../src/lib/revocation');
  assert.equal(isRevokedByIndex(list, 3), true);
  assert.equal(isRevokedByIndex(list, 3), true);
  assert.equal(isRevokedByIndex(list, 4), false);
});

test('isRevokedByIndex error message reports the bitstring bit length', () => {
  const list = loadRevocationList(path.join(__dirname, 'fixtures', 'revocation', 'statuslist2021.json'));
  const { isRevokedByIndex } = require('../src/lib/revocation');
  assert.throws(() => isRevokedByIndex(list, 999), /list has 16 bits/);
});
