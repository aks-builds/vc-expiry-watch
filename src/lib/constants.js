'use strict';

const DEFAULT_DAYS_THRESHOLD = 30;

const REQUIRED_VC_FIELDS = ['@context', 'type', 'issuer', 'credentialSubject', 'issuanceDate'];

const DID_METHOD_REGEX = /^did:[a-z0-9]+:[A-Za-z0-9._:%-]+$/i;

const STATUS = {
  REVOKED: 'revoked',
  EXPIRED: 'expired',
  UPCOMING: 'upcoming',
  INVALID: 'invalid',
  NO_EXPIRY: 'no-expiry',
  VALID: 'valid',
};

module.exports = { DEFAULT_DAYS_THRESHOLD, REQUIRED_VC_FIELDS, DID_METHOD_REGEX, STATUS };
