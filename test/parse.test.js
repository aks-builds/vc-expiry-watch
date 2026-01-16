'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const path = require('path');
const { loadCredential } = require('../src/lib/parse');

test('loadCredential parses a valid JSON-LD credential', () => {
  const file = path.join(__dirname, 'fixtures', 'valid', 'valid-credential.json');
  const result = loadCredential(file);
  assert.equal(result.format, 'jsonld-vc');
  assert.equal(result.document.issuer, 'did:web:example.edu');
});

test('loadCredential throws VCError for a missing file', () => {
  assert.throws(() => loadCredential(path.join(__dirname, 'nope.json')), /Cannot read file/);
});

test('loadCredential detects and decodes a JWT-VC credential', () => {
  const file = path.join(__dirname, 'fixtures', 'valid', 'valid-credential.jwt');
  const result = loadCredential(file);
  assert.equal(result.format, 'jwt-vc');
  assert.equal(result.document.issuer, 'did:web:example.edu');
});

test('loadCredential throws VCError for malformed JSON', () => {
  const file = path.join(__dirname, 'fixtures', 'malformed', 'malformed.json');
  assert.throws(() => loadCredential(file), /Malformed JSON/);
});
