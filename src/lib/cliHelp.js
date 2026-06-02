'use strict';

const HELP = `vc-expiry-watch - monitor Verifiable Credential expiry and revocation status

Usage:
  vc-expiry-watch <path> [options]

Options:
  --days <n>              Days threshold for "upcoming" expiry warning (default 30)
  --revocation-list <p>   Path to a local revocation/status list fixture
  --recursive             Scan directories recursively
  --format <table|json|csv>  Output format (default table)
  --output <file>         Write report to a file instead of stdout
  --quiet                 Suppress non-error output
  --verbose               Print extra diagnostic info
  --help                  Show this help text
  --version               Show version
`;

module.exports = { HELP };
