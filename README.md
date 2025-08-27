# vc-expiry-watch

Verifiable Credentials rarely carry a live pipeline that watches them
after issuance. Wallets, verifiers, and back-office systems accumulate
JSON-LD and JWT-VC credentials whose `expirationDate` quietly slips into
the past, or whose issuer revokes them via a status list nobody is
polling. **vc-expiry-watch** is a small, offline-first CLI and library
that ingests local Verifiable Credential files and reports:

- **Expiry status** — expired, expiring soon (configurable window), or valid
- **Structural validity** — required VC fields present and well-formed
- **Revocation status** — checked against a locally-provided revocation
  or status-list fixture (no live network calls required)

## Usage

```
vc-expiry-watch <path> [options]
```

More options and a full report format are coming as the tool grows.

## Status

Early development. Not yet published to npm.

## Structural validation

Every credential is checked for the required Verifiable Credential
fields: `@context`, `type`, `issuer`, `credentialSubject`, and
`issuanceDate`. Missing fields are reported as structural errors,
independent of expiry status.
