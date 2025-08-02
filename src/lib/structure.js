'use strict';

const { REQUIRED_VC_FIELDS } = require('./constants');

function validateStructure(document) {
  const errors = [];
  for (const field of REQUIRED_VC_FIELDS) {
    if (document[field] === undefined || document[field] === null) {
      errors.push(`Missing required field: ${field}`);
    }
  }
  return { valid: errors.length === 0, errors };
}

module.exports = { validateStructure };
