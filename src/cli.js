'use strict';

const { parseArgs } = require('util');
const { findCredentialFiles } = require('./lib/scan');
const { loadRevocationList } = require('./lib/revocation');
const { buildReport } = require('./lib/report');
const { formatTable } = require('./lib/formatters/table');

function run(argv) {
  const { values, positionals } = parseArgs({
    args: argv,
    allowPositionals: true,
    options: {
      days: { type: 'string' },
      'revocation-list': { type: 'string' },
      recursive: { type: 'boolean' },
      help: { type: 'boolean' },
    },
  });

  if (values.help || positionals.length === 0) {
    process.stdout.write('vc-expiry-watch <path> [--days <n>] [--revocation-list <file>] [--recursive]\n');
    return;
  }

  const days = values.days ? Number(values.days) : undefined;
  const revocationList = values['revocation-list'] ? loadRevocationList(values['revocation-list']) : undefined;
  const files = findCredentialFiles(positionals[0], { recursive: values.recursive });
  const report = buildReport(files, { days, revocationList });

  process.stdout.write(formatTable(report.results) + '\n');
}

module.exports = { run };
