'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { decodeJwt, base64UrlDecode } = require('../src/lib/jwt');

function encodeJwt(header, payload) {
  const enc = (obj) => Buffer.from(JSON.stringify(obj)).toString('base64url');
  return `${enc(header)}.${enc(payload)}.`;
}

test('decodeJwt decodes header and payload', () => {
  const token = encodeJwt({ alg: 'none', typ: 'JWT' }, { iss: 'did:web:example.edu' });
  const { header, payload } = decodeJwt(token);
  assert.equal(header.typ, 'JWT');
  assert.equal(payload.iss, 'did:web:example.edu');
});

test('base64UrlDecode round-trips base64url text', () => {
  const encoded = Buffer.from('hello world').toString('base64url');
  assert.equal(base64UrlDecode(encoded), 'hello world');
});

test('decodeJwt throws VCError on malformed JWT', () => {
  assert.throws(() => decodeJwt('only.two.parts.oops'), /Malformed JWT/);
});

test('decodeJwt throws VCError when the payload segment is not valid base64url JSON', () => {
  assert.throws(() => decodeJwt('eyJhbGciOiJub25lIn0.!!!not-valid-base64url!!!.'), /Malformed JWT/);
});
