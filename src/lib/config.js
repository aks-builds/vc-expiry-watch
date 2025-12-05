'use strict';

const fs = require('fs');
const path = require('path');

function loadConfig(cwd = process.cwd()) {
  const configPath = path.join(cwd, '.vcexpiryrc.json');
  if (!fs.existsSync(configPath)) return {};
  try {
    return JSON.parse(fs.readFileSync(configPath, 'utf8'));
  } catch (err) {
    return {};
  }
}

module.exports = { loadConfig };
