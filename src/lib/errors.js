'use strict';

class VCError extends Error {
  constructor(message, code) {
    super(message);
    this.name = 'VCError';
    this.code = code || 'VC_ERROR';
  }
}

module.exports = { VCError };
