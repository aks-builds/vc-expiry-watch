# Changelog

## [Unreleased]

### Added
- Structural validation of required VC fields, including type and
  credentialSubject shape checks
- Expiry status: expired / upcoming (configurable window) / valid / no-expiry
- JWT-VC auto-detection and decoding (no signature verification)
- Revocation checks against local "simple" and StatusList2021 fixtures
- Recursive directory scanning (`--recursive`)
- JSON output format (`--format json`)
- `.vcexpiryrc.json` config file support, with CLI flags taking precedence
- Optional, CI-untested live fetch wrapper for remote status lists
- `--output <file>` to write reports to disk
- CLI exit codes suitable for CI gating
