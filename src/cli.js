'use strict';

const path = require('path');
const fs = require('fs');
const { parseArgs } = require('util');
const { findCredentialFiles } = require('./lib/scan');
const { loadRevocationList } = require('./lib/revocation');
const { buildReport } = require('./lib/report');
const { loadConfig } = require('./lib/config');
const { formatTable } = require('./lib/formatters/table');
const { formatJson } = require('./lib/formatters/json');
const { formatCsv } = require('./lib/formatters/csv');
const { HELP } = require('./lib/cliHelp');
const pkg = require('../package.json');

function run(argv) {
  let values;
  let positionals;
  try {
    ({ values, positionals } = parseArgs({
      args: argv,
      allowPositionals: true,
      options: {
        days: { type: 'string' },
        'revocation-list': { type: 'string' },
        recursive: { type: 'boolean' },
        format: { type: 'string' },
        output: { type: 'string' },
        verbose: { type: 'boolean' },
        help: { type: 'boolean' },
        version: { type: 'boolean' },
      },
    }));
  } catch (err) {
    process.stderr.write(`Error: ${err.message}\n${HELP}`);
    process.exitCode = 1;
    return;
  }

  if (values.help) {
    process.stdout.write(HELP);
    return;
  }
  if (values.version) {
    process.stdout.write(`${pkg.version}\n`);
    return;
  }

  const config = loadConfig();
  const target = positionals[0] || config.target;
  if (!target) {
    process.stderr.write(`Error: no credential path provided\n${HELP}`);
    process.exitCode = 1;
    return;
  }

  const days = values.days ? Number(values.days) : config.days;
  const revocationListPath = values['revocation-list'] || config.revocationList;
  const format = values.format || config.format || 'table';
  const revocationList = revocationListPath ? loadRevocationList(revocationListPath) : undefined;
  const files = findCredentialFiles(target, { recursive: values.recursive ?? config.recursive });
  const report = buildReport(files, { days, revocationList });

  let output;
  if (format === 'json') output = formatJson(report.results);
  else if (format === 'csv') output = formatCsv(report.results);
  else output = formatTable(report.results);

  if (values.output) {
    fs.writeFileSync(values.output, output.endsWith('\n') ? output : output + '\n');
  } else {
    process.stdout.write(output + '\n');
  }

  if (values.verbose) {
    process.stdout.write(`\nScanned target: ${path.resolve(target)}\n`);
  }

  const hasProblems = report.summary.expired > 0 || report.summary.revoked > 0 || report.summary.invalid > 0;
  process.exitCode = hasProblems ? 1 : 0;
}

module.exports = { run };
