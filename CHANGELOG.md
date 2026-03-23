# Changelog

## [Unreleased]

### Added
- Structural validation of required VC fields, including @context,
  type, credentialSubject shape, and issuer (DID/HTTPS) checks
- Expiry status: expired / upcoming (configurable window) / valid / no-expiry
- JWT-VC auto-detection and decoding (no signature verification)
- Revocation checks against local "simple" and StatusList2021 fixtures
- Recursive directory scanning (`--recursive`)
- Table, JSON, and CSV output formats
- `.vcexpiryrc.json` config file support, with CLI flags taking precedence
- Optional, CI-untested live fetch wrapper for remote status lists
- `--output <file>` to write reports to disk
- CLI exit codes suitable for CI gating

### Fixed
- `npm test` now uses bare `node --test` for correct default discovery
