'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const path = require('path');
const { findCredentialFiles } = require('../src/lib/scan');

test('findCredentialFiles returns a single file as-is', () => {
  const file = path.join(__dirname, 'fixtures', 'valid', 'valid-credential.json');
  assert.deepEqual(findCredentialFiles(file), [file]);
});

test('findCredentialFiles lists credential files in a directory (non-recursive)', () => {
  const dir = path.join(__dirname, 'fixtures', 'valid');
  const files = findCredentialFiles(dir);
  assert.ok(files.length > 0);
  assert.ok(files.every((f) => f.endsWith('.json') || f.endsWith('.jwt')));
});

test('findCredentialFiles recurses into subdirectories when recursive:true', () => {
  const dir = path.join(__dirname, 'fixtures', 'nested');
  const files = findCredentialFiles(dir, { recursive: true });
  assert.ok(files.some((f) => f.endsWith('nested-credential.json')));
});

test('findCredentialFiles does not recurse by default', () => {
  const dir = path.join(__dirname, 'fixtures', 'nested');
  const files = findCredentialFiles(dir);
  assert.equal(files.length, 0);
});

test('findCredentialFiles throws for a nonexistent path', () => {
  assert.throws(() => findCredentialFiles(path.join(__dirname, 'fixtures', 'does-not-exist')));
});
