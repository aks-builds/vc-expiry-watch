'use strict';

const CODES = {
  FILE_READ_ERROR: 'FILE_READ_ERROR',
  MALFORMED_JSON: 'MALFORMED_JSON',
  MALFORMED_JWT: 'MALFORMED_JWT',
  UNKNOWN_REVOCATION_FORMAT: 'UNKNOWN_REVOCATION_FORMAT',
  INDEX_OUT_OF_RANGE: 'INDEX_OUT_OF_RANGE',
};

class VCError extends Error {
  constructor(message, code) {
    super(message);
    this.name = 'VCError';
    this.code = code || 'VC_ERROR';
  }
}

module.exports = { VCError, CODES };
