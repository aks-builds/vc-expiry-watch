'use strict';

const { parseArgs } = require('util');
const { findFilesFallback } = require('./lib/fallbackScan');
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
      help: { type: 'boolean' },
    },
  });

  if (values.help || positionals.length === 0) {
    process.stdout.write('vc-expiry-watch <path> [--days <n>] [--revocation-list <file>]\n');
    return;
  }

  const days = values.days ? Number(values.days) : undefined;
  const revocationList = values['revocation-list'] ? loadRevocationList(values['revocation-list']) : undefined;
  const files = findFilesFallback(positionals[0]);
  const report = buildReport(files, { days, revocationList });

  process.stdout.write(formatTable(report.results) + '\n');
}

module.exports = { run };
