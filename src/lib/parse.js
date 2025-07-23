'use strict';

const fs = require('fs');
const { VCError } = require('./errors');

function loadCredential(filePath) {
  let raw;
  try {
    raw = fs.readFileSync(filePath, 'utf8');
  } catch (err) {
    throw new VCError(`Cannot read file: ${filePath}`, 'FILE_READ_ERROR');
  }

  let document;
  try {
    document = JSON.parse(raw.trim());
  } catch (err) {
    throw new VCError(`Malformed JSON in ${filePath}: ${err.message}`, 'MALFORMED_JSON');
  }
  return { format: 'jsonld-vc', filePath, raw, document };
}

module.exports = { loadCredential };
