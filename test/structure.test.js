'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const path = require('path');
const { loadCredential } = require('../src/lib/parse');
const { validateStructure } = require('../src/lib/structure');

test('validateStructure passes a well-formed credential', () => {
  const file = path.join(__dirname, 'fixtures', 'valid', 'valid-credential.json');
  const { document } = loadCredential(file);
  const result = validateStructure(document);
  assert.equal(result.valid, true);
});

test('validateStructure reports missing required fields', () => {
  const file = path.join(__dirname, 'fixtures', 'invalid', 'missing-fields-credential.json');
  const { document } = loadCredential(file);
  const result = validateStructure(document);
  assert.equal(result.valid, false);
  assert.ok(result.errors.some((e) => e.includes('issuer')));
});

test('validateStructure accepts an array of credentialSubject objects', () => {
  const file = path.join(__dirname, 'fixtures', 'valid', 'multi-subject-credential.json');
  const { document } = loadCredential(file);
  const result = validateStructure(document);
  assert.equal(result.valid, true);
});

test('validateStructure accepts @context as a single string', () => {
  const file = path.join(__dirname, 'fixtures', 'valid', 'string-context-credential.json');
  const { document } = loadCredential(file);
  const result = validateStructure(document);
  assert.equal(result.valid, true);
});

test('validateStructure does not falsely flag nested credentialSubject arrays with valid objects', () => {
  const file = path.join(__dirname, 'fixtures', 'valid', 'multi-subject-credential.json');
  const { document } = loadCredential(file);
  const result = validateStructure(document);
  assert.deepEqual(result.errors, []);
});

test('validateStructure flags a credential missing @context entirely', () => {
  const result = require('../src/lib/structure').validateStructure({
    type: ['VerifiableCredential'],
    issuer: 'did:web:example.edu',
    issuanceDate: '2024-01-01T00:00:00Z',
    credentialSubject: { id: 'did:example:nocontext' },
  });
  assert.equal(result.valid, false);
  assert.ok(result.errors.some((e) => e.includes('@context')));
});

test('validateStructure flags a credential missing issuanceDate', () => {
  const file = path.join(__dirname, 'fixtures', 'invalid', 'missing-issuance-date-credential.json');
  const { document } = loadCredential(file);
  const result = validateStructure(document);
  assert.equal(result.valid, false);
  assert.ok(result.errors.some((e) => e.includes('issuanceDate')));
});
