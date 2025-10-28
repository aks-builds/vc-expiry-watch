# Changelog

## [Unreleased]

### Added
- Structural validation of required VC fields, including type and
  credentialSubject shape checks
- Expiry status: expired / upcoming (configurable window) / valid / no-expiry
- JWT-VC auto-detection and decoding (no signature verification)
- Revocation checks against local "simple" and StatusList2021 fixtures
- Basic CLI with `--days` and `--revocation-list` flags
- Table formatter for reports
