'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { formatJson } = require('../src/lib/formatters/json');
const { formatTable } = require('../src/lib/formatters/table');

test('formatJson produces valid parseable JSON', () => {
  const out = formatJson([{ file: 'a.json', status: 'valid' }]);
  assert.deepEqual(JSON.parse(out), [{ file: 'a.json', status: 'valid' }]);
});

test('formatTable pads columns and includes a header separator', () => {
  const out = formatTable([{ file: 'a.json', status: 'valid' }]);
  const lines = out.split('\n');
  assert.equal(lines[0].includes('File'), true);
  assert.ok(lines[1].startsWith('-'));
});

test('formatCsv emits a header row and one row per result', () => {
  const { formatCsv } = require('../src/lib/formatters/csv');
  const out = formatCsv([{ file: 'a.json', status: 'valid', expirationDate: null }]);
  const lines = out.split('\n');
  assert.equal(lines[0], 'file,status,expirationDate');
  assert.equal(lines.length, 2);
});

test('escapeCsv wraps values containing commas or quotes', () => {
  const { escapeCsv } = require('../src/lib/formatters/csv');
  assert.equal(escapeCsv('Example, Inc.'), '"Example, Inc."');
  assert.equal(escapeCsv('say "hi"'), '"say ""hi"""');
  assert.equal(escapeCsv('plain'), 'plain');
});
