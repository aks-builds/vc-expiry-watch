'use strict';

const { STATUS, STATUS_PRIORITY } = require('./statusPriority');
const { loadCredential } = require('./parse');
const { validateStructure } = require('./structure');
const { checkExpiry } = require('./expiry');
const { checkRevocation } = require('./revocation');

function evaluateFile(filePath, options = {}) {
  const { document, format } = loadCredential(filePath);
  const structure = validateStructure(document);
  const expiry = checkExpiry(document, options);
  const revocation = checkRevocation(document, options.revocationList);

  let status = expiry.status;
  if (!structure.valid) status = STATUS.INVALID;
  if (revocation.checked && revocation.revoked) status = STATUS.REVOKED;

  return { file: filePath, format, status, expirationDate: expiry.expirationDate, structure, revocation };
}

function buildReport(files, options = {}) {
  const results = files.map((f) => evaluateFile(f, options));
  results.sort((a, b) => STATUS_PRIORITY.indexOf(a.status) - STATUS_PRIORITY.indexOf(b.status));
  const summary = { total: results.length };
  for (const r of results) summary[r.status] = (summary[r.status] || 0) + 1;
  return { results, summary };
}

module.exports = { buildReport, evaluateFile };
