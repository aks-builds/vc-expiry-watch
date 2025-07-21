'use strict';

function run(argv) {
  if (argv.includes('--help')) {
    process.stdout.write('vc-expiry-watch <path> [options]\n');
    return;
  }
  process.stdout.write('vc-expiry-watch: no command implemented yet\n');
}

module.exports = { run };
