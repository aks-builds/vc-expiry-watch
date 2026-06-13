'use strict';

const fs = require('fs');
const { VCError } = require('./errors');

const bitstringCache = new WeakMap();

function readJsonFile(filePath, notFoundMessage, code) {
  let raw;
  try {
    raw = fs.readFileSync(filePath, 'utf8');
  } catch (err) {
    throw new VCError(notFoundMessage, code);
  }
  return raw;
}

function loadRevocationList(filePath) {
  const raw = readJsonFile(filePath, `Cannot read revocation list: ${filePath}`, 'FILE_READ_ERROR');
  let data;
  try {
    data = JSON.parse(raw);
  } catch (err) {
    throw new VCError(`Malformed revocation list JSON: ${err.message}`, 'MALFORMED_JSON');
  }

  if (Array.isArray(data.revoked)) {
    return { format: 'simple', revokedIds: new Set(data.revoked) };
  }

  if (data.credentialSubject && data.credentialSubject.encodedList) {
    return { format: 'statuslist2021', encodedList: data.credentialSubject.encodedList };
  }

  throw new VCError('Unrecognized revocation list format', 'UNKNOWN_REVOCATION_FORMAT');
}

function getBitstring(list) {
  if (!bitstringCache.has(list)) {
    bitstringCache.set(list, Buffer.from(list.encodedList, 'base64'));
  }
  return bitstringCache.get(list);
}

function isRevokedByIndex(list, index) {
  const buf = getBitstring(list);
  const byteIndex = Math.floor(index / 8);
  if (byteIndex >= buf.length) {
    throw new VCError(
      `Status list index ${index} out of range (list has ${buf.length * 8} bits)`,
      'INDEX_OUT_OF_RANGE'
    );
  }
  const bitIndex = index % 8;
  return (buf[byteIndex] & (0x80 >> bitIndex)) !== 0;
}

function checkRevocation(document, list) {
  if (!list) return { checked: false, revoked: false };

  if (list.format === 'simple') {
    if (list.revokedIds.size === 0) return { checked: true, revoked: false };
    const id = document.id;
    if (!id) return { checked: false, revoked: false };
    return { checked: true, revoked: list.revokedIds.has(id) };
  }

  if (list.format === 'statuslist2021') {
    const status = document.credentialStatus;
    if (!status || status.statusListIndex === undefined) {
      return { checked: false, revoked: false };
    }
    return { checked: true, revoked: isRevokedByIndex(list, Number(status.statusListIndex)) };
  }

  return { checked: false, revoked: false };
}

module.exports = { loadRevocationList, checkRevocation, isRevokedByIndex };
