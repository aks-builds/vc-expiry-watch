'use strict';

const DEFAULT_DAYS_THRESHOLD = 30;

const REQUIRED_VC_FIELDS = ['@context', 'type', 'issuer', 'credentialSubject', 'issuanceDate'];

module.exports = { DEFAULT_DAYS_THRESHOLD, REQUIRED_VC_FIELDS };
