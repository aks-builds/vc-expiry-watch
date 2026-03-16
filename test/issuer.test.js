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

test('validateIssuer accepts a did:web issuer object loaded from a fixture', () => {
  const path = require('path');
  const { loadCredential } = require('../src/lib/parse');
  const file = path.join(__dirname, 'fixtures', 'issuer', 'did-web-object-credential.json');
  const { document } = loadCredential(file);
  assert.equal(validateIssuer(document.issuer), true);
});

test('validateIssuer accepts did:key and did:ion issuers', () => {
  assert.equal(validateIssuer('did:key:z6MkfriQhqgo6dEtxxKQZWXWmxWtC13XJnnG5FCkfMTM4RGD'), true);
  assert.equal(validateIssuer('did:ion:EiClkZMDxPKqC9c-umQfPkGZ9zQtLoAOhr72vXcTNiiA1w'), true);
});
