'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const path = require('path');
const { execFileSync } = require('child_process');

const BIN = path.join(__dirname, '..', 'bin', 'vc-expiry-watch.js');

function runCli(args) {
  try {
    const stdout = execFileSync('node', [BIN, ...args], { encoding: 'utf8' });
    return { stdout, status: 0 };
  } catch (err) {
    return { stdout: err.stdout, status: err.status };
  }
}

test('CLI exits 0 for an all-valid directory', () => {
  const dir = path.join(__dirname, 'fixtures', 'valid');
  const { status } = runCli([dir]);
  assert.equal(status, 0);
});

test('CLI exits non-zero when an expired credential is present', () => {
  const dir = path.join(__dirname, 'fixtures', 'expired');
  const { status } = runCli([dir]);
  assert.equal(status, 1);
});
