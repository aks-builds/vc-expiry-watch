'use strict';

const path = require('path');
const { parseArgs } = require('util');
const { findCredentialFiles } = require('./lib/scan');
const { loadRevocationList } = require('./lib/revocation');
const { buildReport } = require('./lib/report');
const { formatTable } = require('./lib/formatters/table');
const { formatJson } = require('./lib/formatters/json');

function run(argv) {
  const { values, positionals } = parseArgs({
    args: argv,
    allowPositionals: true,
    options: {
      days: { type: 'string' },
      'revocation-list': { type: 'string' },
      recursive: { type: 'boolean' },
      format: { type: 'string' },
      verbose: { type: 'boolean' },
      help: { type: 'boolean' },
    },
  });

  if (values.help || positionals.length === 0) {
    process.stdout.write('vc-expiry-watch <path> [--days <n>] [--revocation-list <file>] [--recursive] [--format table|json] [--verbose]\n');
    return;
  }

  const days = values.days ? Number(values.days) : undefined;
  const revocationList = values['revocation-list'] ? loadRevocationList(values['revocation-list']) : undefined;
  const files = findCredentialFiles(positionals[0], { recursive: values.recursive });
  const report = buildReport(files, { days, revocationList });

  const output = values.format === 'json' ? formatJson(report.results) : formatTable(report.results);
  process.stdout.write(output + '\n');

  if (values.verbose) {
    process.stdout.write(`\nScanned target: ${path.resolve(positionals[0])}\n`);
  }

  const hasProblems = report.summary.expired > 0 || report.summary.revoked > 0 || report.summary.invalid > 0;
  process.exitCode = hasProblems ? 1 : 0;
}

module.exports = { run };
