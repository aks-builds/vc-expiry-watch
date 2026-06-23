'use strict';

const fs = require('fs');
const { VCError } = require('./errors');
const { decodeJwt, looksLikeJwt } = require('./jwt');

function loadCredential(filePath) {
  let raw;
  try {
    raw = fs.readFileSync(filePath, 'utf8');
  } catch (err) {
    throw new VCError(`Cannot read file: ${filePath}`, 'FILE_READ_ERROR');
  }

  const trimmed = raw.trim();

  if (looksLikeJwt(trimmed)) {
    let payload;
    try {
      payload = decodeJwt(trimmed).payload;
    } catch (err) {
      if (err instanceof VCError) throw err;
      throw new VCError(`Malformed JWT in ${filePath}: ${err.message}`, 'MALFORMED_JWT');
    }
    const document = payload.vc || payload;
    return { format: 'jwt-vc', filePath, raw: trimmed, document, jwtPayload: payload };
  }

  let document;
  try {
    document = JSON.parse(trimmed);
  } catch (err) {
    throw new VCError(`Malformed JSON in ${filePath}: ${err.message}`, 'MALFORMED_JSON');
  }
  return { format: 'jsonld-vc', filePath, raw: trimmed, document };
}

module.exports = { loadCredential };
