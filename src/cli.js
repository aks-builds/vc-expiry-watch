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

function parseCliArgs(argv) {
  return parseArgs({
    args: argv,
    allowPositionals: true,
    options: {
      days: { type: 'string' },
      'revocation-list': { type: 'string' },
      recursive: { type: 'boolean' },
      format: { type: 'string' },
      output: { type: 'string' },
      verbose: { type: 'boolean' },
      quiet: { type: 'boolean' },
      help: { type: 'boolean' },
      version: { type: 'boolean' },
    },
  });
}

function resolveOptions(values, positionals) {
  const config = loadConfig();
  const target = positionals[0] || config.target;
  const days = values.days ? Number(values.days) : config.days;
  const revocationListPath = values['revocation-list'] || config.revocationList;
  const format = values.format || config.format || 'table';
  const recursive = values.recursive ?? config.recursive;
  return { target, days, revocationListPath, format, recursive };
}

function formatResults(results, format) {
  if (format === 'json') return formatJson(results);
  if (format === 'csv') return formatCsv(results);
  return formatTable(results);
}

function fail(message) {
  process.stderr.write(`Error: ${message}\n`);
  process.exitCode = 1;
}

function run(argv) {
  let values;
  let positionals;
  try {
    ({ values, positionals } = parseCliArgs(argv));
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

  const { target, days, revocationListPath, format, recursive } = resolveOptions(values, positionals);
  if (!target) {
    fail(`no credential path provided\n${HELP}`);
    return;
  }

  const revocationList = revocationListPath ? loadRevocationList(revocationListPath) : undefined;
  const files = findCredentialFiles(target, { recursive });

  if (files.length === 0) {
    fail(`no credential files found at ${target}`);
    return;
  }

  const report = buildReport(files, { days, revocationList });
  const output = formatResults(report.results, format);

  if (values.output) {
    fs.writeFileSync(values.output, output.endsWith('\n') ? output : output + '\n');
  } else if (!values.quiet) {
    process.stdout.write(output + '\n');
  }

  if (values.verbose) {
    process.stdout.write(`\nScanned target: ${path.resolve(target)}\n`);
  }

  const hasProblems = report.summary.expired > 0 || report.summary.revoked > 0 || report.summary.invalid > 0;
  process.exitCode = hasProblems ? 1 : 0;
}

module.exports = { run, parseCliArgs, resolveOptions, formatResults };
