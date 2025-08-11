'use strict';

const { parseArgs } = require('util');
const { loadCredential } = require('./lib/parse');
const { validateStructure } = require('./lib/structure');
const { checkExpiry } = require('./lib/expiry');

function run(argv) {
  const { values, positionals } = parseArgs({
    args: argv,
    allowPositionals: true,
    options: {
      days: { type: 'string' },
      help: { type: 'boolean' },
    },
  });

  if (values.help || positionals.length === 0) {
    process.stdout.write('vc-expiry-watch <path> [--days <n>]\n');
    return;
  }

  const days = values.days ? Number(values.days) : undefined;
  const { document } = loadCredential(positionals[0]);
  const structure = validateStructure(document);
  const expiry = checkExpiry(document, { days });

  process.stdout.write(`status=${expiry.status} structurallyValid=${structure.valid}\n`);
}

module.exports = { run };
