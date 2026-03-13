'use strict';

// Matches any registered DID method syntax, e.g. did:web:, did:key:, did:ion:,
// did:ethr:, not just did:web: which was the only method exercised so far.
const DID_METHOD_REGEX = /^did:[a-z0-9]+:[A-Za-z0-9._:%-]+$/i;

function validateIssuer(issuer) {
  if (typeof issuer === 'string') {
    return DID_METHOD_REGEX.test(issuer) || /^https?:\/\//.test(issuer);
  }
  if (issuer && typeof issuer === 'object' && typeof issuer.id === 'string') {
    return DID_METHOD_REGEX.test(issuer.id) || /^https?:\/\//.test(issuer.id);
  }
  return false;
}

module.exports = { validateIssuer, DID_METHOD_REGEX };
