'use strict';

function escapeCsv(value) {
  const str = String(value);
  if (/[",\n]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

function formatCsv(results) {
  const header = ['file', 'status', 'expirationDate'];
  const lines = [header.join(',')];
  for (const r of results) {
    lines.push([
      escapeCsv(r.file),
      escapeCsv(r.status),
      escapeCsv(r.expirationDate ? r.expirationDate.toISOString() : ''),
    ].join(','));
  }
  return lines.join('\n');
}

module.exports = { formatCsv, escapeCsv };
