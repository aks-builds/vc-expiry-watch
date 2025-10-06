'use strict';

const { VCError } = require('./errors');

function base64UrlDecode(input) {
  const padded = input.replace(/-/g, '+').replace(/_/g, '/');
  const pad = padded.length % 4 === 0 ? '' : '='.repeat(4 - (padded.length % 4));
  return Buffer.from(padded + pad, 'base64').toString('utf8');
}

function decodeJwt(token) {
  const parts = token.trim().split('.');
  if (parts.length !== 3) {
    throw new VCError('Malformed JWT: expected 3 dot-separated parts', 'MALFORMED_JWT');
  }
  const [headerPart, payloadPart] = parts;
  const header = JSON.parse(base64UrlDecode(headerPart));
  const payload = JSON.parse(base64UrlDecode(payloadPart));
  return { header, payload };
}

function looksLikeJwt(raw) {
  return /^[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]*$/.test(raw.trim());
}

module.exports = { decodeJwt, looksLikeJwt, base64UrlDecode };
