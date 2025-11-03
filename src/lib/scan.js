'use strict';

const fs = require('fs');
const path = require('path');

const CREDENTIAL_EXTENSIONS = new Set(['.json', '.jwt']);

function findCredentialFiles(target, options = {}) {
  const stat = fs.statSync(target);
  if (stat.isFile()) return [target];

  const results = [];
  const entries = fs.readdirSync(target, { withFileTypes: true });
  for (const entry of entries) {
    const fullPath = path.join(target, entry.name);
    if (entry.isDirectory()) {
      if (options.recursive) {
        results.push(...findCredentialFiles(fullPath, options));
      }
      continue;
    }
    if (CREDENTIAL_EXTENSIONS.has(path.extname(entry.name).toLowerCase())) {
      results.push(fullPath);
    }
  }
  return results;
}

module.exports = { findCredentialFiles };
