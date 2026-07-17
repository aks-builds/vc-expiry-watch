# Changelog

## [Unreleased]

## [1.0.1] - 2026-07-17

### Added
- Structural validation of required VC fields, including @context,
  type, credentialSubject shape, and issuer (DID/HTTPS) checks
- Expiry status: expired / upcoming (configurable window) / valid / no-expiry
- JWT-VC auto-detection and decoding (no signature verification)
- Revocation checks against local "simple" and StatusList2021 fixtures,
  with auto-format-detection and a documented status priority order
- Recursive directory scanning (`--recursive`)
- Table, JSON, and CSV output formats
- `.vcexpiryrc.json` config file support, with CLI flags taking precedence
- Optional, CI-untested live fetch wrapper for remote status lists
- `--output`, `--verbose`, `--quiet`, `--version`, `--help` CLI flags
- CLI exit codes suitable for CI gating, including zero-files-matched
- `package.json` `bin`/`files`/`keywords` fields for npm packaging
- End-to-end integration test suite
- `src/index.js` programmatic library API
- Real terminal screenshot and curated demo credential set in README

### Fixed
- `npm test` now uses bare `node --test` for correct default discovery
- Unknown CLI flags now produce a clear error instead of a crash
- Revoked-and-expired credentials are consistently reported as `revoked`
- Zero matching credential files now errors instead of silently exiting 0
- Upcoming-expiry boundary now compares whole-day counts consistently
- `package.json` `main` now resolves to a real file (`src/index.js`)

### Removed
- Unused `CODES` export from `errors.js`
