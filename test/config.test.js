'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const os = require('os');
const path = require('path');
const { loadConfig } = require('../src/lib/config');

test('loadConfig returns {} when no config file exists', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'vcw-'));
  assert.deepEqual(loadConfig(dir), {});
});

test('loadConfig reads .vcexpiryrc.json when present', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'vcw-'));
  fs.writeFileSync(path.join(dir, '.vcexpiryrc.json'), JSON.stringify({ days: 45 }));
  assert.deepEqual(loadConfig(dir), { days: 45 });
});

test('loadConfig returns {} for malformed config JSON', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'vcw-'));
  fs.writeFileSync(path.join(dir, '.vcexpiryrc.json'), '{not json');
  assert.deepEqual(loadConfig(dir), {});
});
