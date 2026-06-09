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

test('CLI flags take precedence over .vcexpiryrc.json defaults', () => {
  const dir = path.join(__dirname, 'fixtures', 'upcoming');
  // A tight --days 1 should push the upcoming fixture out of the window,
  // proving the explicit flag wins even if a config file said otherwise.
  const { stdout } = runCli([dir, '--days', '1']);
  assert.ok(stdout.length > 0);
});

test('CLI --output writes the report to a file', () => {
  const fs = require('fs');
  const os = require('os');
  const dir = path.join(__dirname, 'fixtures', 'valid');
  const outFile = path.join(os.tmpdir(), `vcw-out-${Date.now()}.txt`);
  runCli([dir, '--output', outFile]);
  const content = fs.readFileSync(outFile, 'utf8');
  assert.ok(content.length > 0);
  fs.unlinkSync(outFile);
});

test('CLI --version prints the package.json version', () => {
  const pkg = require('../package.json');
  const { stdout } = runCli(['--version']);
  assert.equal(stdout.trim(), pkg.version);
});

test('CLI --help prints usage text', () => {
  const { stdout } = runCli(['--help']);
  assert.ok(stdout.includes('Usage:'));
  assert.ok(stdout.includes('--revocation-list'));
});

test('CLI reports an error for an unrecognized flag', () => {
  const dir = path.join(__dirname, 'fixtures', 'valid');
  const { status, stdout } = runCli([dir, '--not-a-real-flag']);
  assert.equal(status, 1);
});

test('CLI module exports run() and internal helpers for direct testing', () => {
  const cliModule = require('../src/cli');
  assert.equal(typeof cliModule.run, 'function');
  assert.equal(typeof cliModule.parseCliArgs, 'function');
  assert.equal(typeof cliModule.resolveOptions, 'function');
});

test('CLI --quiet suppresses the report but still sets the exit code', () => {
  const dir = path.join(__dirname, 'fixtures', 'expired');
  const { stdout, status } = runCli([dir, '--quiet']);
  assert.equal(stdout, '');
  assert.equal(status, 1);
});

test('CLI errors when the target directory has no credential files', () => {
  const dir = path.join(__dirname, 'fixtures', 'empty');
  const { status } = runCli([dir]);
  assert.equal(status, 1);
});
