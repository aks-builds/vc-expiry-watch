'use strict';

module.exports = {
  loadCredential: require('./lib/parse').loadCredential,
  validateStructure: require('./lib/structure').validateStructure,
  validateIssuer: require('./lib/issuer').validateIssuer,
  checkExpiry: require('./lib/expiry').checkExpiry,
  loadRevocationList: require('./lib/revocation').loadRevocationList,
  checkRevocation: require('./lib/revocation').checkRevocation,
  findCredentialFiles: require('./lib/scan').findCredentialFiles,
  buildReport: require('./lib/report').buildReport,
  evaluateFile: require('./lib/report').evaluateFile,
};
