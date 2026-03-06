'use strict';

const { REQUIRED_VC_FIELDS } = require('./constants');
const { validateIssuer } = require('./issuer');

function normalizeContext(context) {
  return Array.isArray(context) ? context : [context];
}

function validateStructure(document) {
  const errors = [];

  for (const field of REQUIRED_VC_FIELDS) {
    if (document[field] === undefined || document[field] === null) {
      errors.push(`Missing required field: ${field}`);
    }
  }

  if (document['@context']) {
    const contexts = normalizeContext(document['@context']);
    if (contexts.length === 0 || contexts.some((c) => typeof c !== 'string')) {
      errors.push('@context must be a string or array of strings');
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

  if (document.issuer !== undefined && !validateIssuer(document.issuer)) {
    errors.push('issuer must be a DID or HTTPS URL (string or object with id)');
  }

  return { valid: errors.length === 0, errors };
}

module.exports = { validateStructure };
