'use strict';

const { loadCredential } = require('./parse');
const { validateStructure } = require('./structure');
const { checkExpiry } = require('./expiry');

function evaluateFile(filePath, options = {}) {
  const { document, format } = loadCredential(filePath);
  const structure = validateStructure(document);
  const expiry = checkExpiry(document, options);
  const status = !structure.valid ? 'invalid' : expiry.status;
  return { file: filePath, format, status, expirationDate: expiry.expirationDate, structure };
}

function buildReport(files, options = {}) {
  const results = files.map((f) => evaluateFile(f, options));
  const summary = { total: results.length };
  for (const r of results) summary[r.status] = (summary[r.status] || 0) + 1;
  return { results, summary };
}

module.exports = { buildReport, evaluateFile };
