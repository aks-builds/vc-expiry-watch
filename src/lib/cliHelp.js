'use strict';

const HELP = `vc-expiry-watch - monitor Verifiable Credential expiry and revocation status

Usage:
  vc-expiry-watch <path> [options]

Options:
  --days <n>              Days threshold for "upcoming" expiry warning (default 30)
  --revocation-list <p>   Path to a local revocation/status list fixture
  --recursive             Scan directories recursively
  --format <table|json>   Output format (default table)
  --verbose               Print extra diagnostic info
  --help                  Show this help text
`;

module.exports = { HELP };
