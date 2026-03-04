'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { validateIssuer } = require('../src/lib/issuer');

test('validateIssuer accepts a did:web string', () => {
  assert.equal(validateIssuer('did:web:example.edu'), true);
});

test('validateIssuer accepts an object with a DID id', () => {
  assert.equal(validateIssuer({ id: 'did:web:example.edu', name: 'Example' }), true);
});

test('validateIssuer rejects a plain non-DID, non-URL string', () => {
  assert.equal(validateIssuer('example-university'), false);
});
