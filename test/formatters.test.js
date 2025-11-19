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
