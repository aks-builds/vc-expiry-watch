'use strict';

const fs = require('fs');
const { VCError } = require('./errors');

function loadRevocationList(filePath) {
  let raw;
  try {
    raw = fs.readFileSync(filePath, 'utf8');
  } catch (err) {
    throw new VCError(`Cannot read revocation list: ${filePath}`, 'FILE_READ_ERROR');
  }
  let data;
  try {
    data = JSON.parse(raw);
  } catch (err) {
    throw new VCError(`Malformed revocation list JSON: ${err.message}`, 'MALFORMED_JSON');
  }
  if (Array.isArray(data.revoked)) {
    return { format: 'simple', revokedIds: new Set(data.revoked) };
  }
  throw new VCError('Unrecognized revocation list format', 'UNKNOWN_REVOCATION_FORMAT');
}

function checkRevocation(document, list) {
  if (!list) return { checked: false, revoked: false };
  if (list.format === 'simple') {
    const id = document.id;
    if (!id) return { checked: false, revoked: false };
    return { checked: true, revoked: list.revokedIds.has(id) };
  }
  return { checked: false, revoked: false };
}

module.exports = { loadRevocationList, checkRevocation };
