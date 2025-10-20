'use strict';

const { REQUIRED_VC_FIELDS } = require('./constants');

function validateStructure(document) {
  const errors = [];

  for (const field of REQUIRED_VC_FIELDS) {
    if (document[field] === undefined || document[field] === null) {
      errors.push(`Missing required field: ${field}`);
    }
  }

  if (document.type) {
    const types = Array.isArray(document.type) ? document.type : [document.type];
    if (!types.includes('VerifiableCredential')) {
      errors.push('type must include "VerifiableCredential"');
    }
  }

  if (document.credentialSubject !== undefined) {
    const subjects = Array.isArray(document.credentialSubject)
      ? document.credentialSubject
      : [document.credentialSubject];
    if (subjects.length === 0 || subjects.some((s) => typeof s !== 'object' || s === null)) {
      errors.push('credentialSubject must be an object or non-empty array of objects');
    }
  }

  return { valid: errors.length === 0, errors };
}

module.exports = { validateStructure };
