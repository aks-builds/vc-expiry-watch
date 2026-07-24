<h1 align="center">📜 vc-expiry-watch</h1>

<p align="center"><strong>Offline CLI/library that catches expired, structurally invalid, and revoked Verifiable Credentials before they cause an outage.</strong></p>

<p align="center">
  <a href="https://github.com/aks-builds/vc-expiry-watch/actions/workflows/ci.yml"><img alt="CI" src="https://github.com/aks-builds/vc-expiry-watch/actions/workflows/ci.yml/badge.svg"></a>
  <a href="https://github.com/aks-builds/vc-expiry-watch/actions/workflows/codeql.yml"><img alt="CodeQL" src="https://github.com/aks-builds/vc-expiry-watch/actions/workflows/codeql.yml/badge.svg"></a>
  <a href="https://www.npmjs.com/package/vc-expiry-watch"><img alt="npm version" src="https://img.shields.io/npm/v/vc-expiry-watch"></a>
  <a href="LICENSE"><img alt="License: MIT" src="https://img.shields.io/badge/License-MIT-yellow.svg"></a>
</p>

<p align="center">
  <img src=".github/media/cli-report-demo.svg" alt="vc-expiry-watch scanning a directory of demo credentials and printing a table report with valid, upcoming, expired, and revoked statuses" width="640">
</p>

<p align="center"><em>A real capture of <code>vc-expiry-watch</code> scanning this repo's own <code>examples/credentials</code> fixtures against <code>examples/demo-revocation-list.json</code> — not a mockup.</em></p>

<p align="center">
  <img src=".github/media/how-it-works.png" width="900" alt="How vc-expiry-watch works: CLI loads options and a local revocation-list fixture, scans for credential files, then per file runs structural validation, an expiry check, and a revocation check, combines them into one prioritized status, and reports with a CI-friendly exit code" />
</p>

## Why vc-expiry-watch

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

```
node bin/vc-expiry-watch.js examples/credentials --recursive --revocation-list examples/demo-revocation-list.json
```

## CLI reference

| Flag | Description |
| --- | --- |
| `--days <n>` | Days threshold for "upcoming" expiry (default 30) |
| `--revocation-list <path>` | Local revocation/status list fixture |
| `--recursive` | Scan directories recursively |
| `--format <table\|json\|csv>` | Output format (default table) |
| `--output <file>` | Write report to a file instead of stdout |
| `--verbose` | Print extra diagnostic info |
| `--help` | Show usage |
| `--version` | Show version |

## Structural validation

Every credential is checked for the required Verifiable Credential
fields: `@context`, `type`, `issuer`, `credentialSubject`, and
`issuanceDate`. Missing fields are reported as structural errors,
independent of expiry status.

## Issuer validation

`issuer` is accepted either as a DID string (any `did:<method>:...`), an
HTTPS URL, or an object with an `id` in one of those forms. Anything
else is reported as a structural error.

## Revocation checks

Revocation is checked against a locally-provided fixture in one of two
formats:

- **Simple list** — `{ "revoked": ["<credential id>", ...] }`
- **StatusList2021** — a `StatusList2021Credential` with a base64-encoded
  `encodedList` bitstring, referenced by a credential's
  `credentialStatus.statusListIndex`

No live network calls are made when checking revocation; the list is
always read from a local file via `--revocation-list <path>`.

### Revocation list format comparison

| Format | Shape | Lookup key |
| --- | --- | --- |
| `simple` | `{ "revoked": ["<id>", ...] }` | credential `id` |
| `statuslist2021` | `StatusList2021Credential` with `encodedList` | `credentialStatus.statusListIndex` |

The format is auto-detected from the file passed to
`--revocation-list`; no separate flag is needed.

## JWT-VC support

In addition to JSON-LD credentials, `.jwt` files containing a JWT-VC
(a signed JWT whose payload has a `vc` claim, or an unwrapped VC-shaped
payload) are auto-detected and decoded. No signature verification is
performed — this tool only inspects structure, expiry (`expirationDate`
or numeric `exp`), and revocation status, all against local data.

## Status priority

When a credential trips more than one check at once, the report shows a
single, prioritized status: **revoked** > **invalid** (structural) >
**expired** > **upcoming** > **no-expiry** > **valid**. A revoked
credential is always reported as `revoked`, even if it has also expired.

## Exit codes for CI

`vc-expiry-watch` exits `0` when every scanned credential is valid (or
merely upcoming), and exits `1` if any credential is expired, revoked,
or structurally invalid — making it easy to wire into a CI pipeline as a
credential-health gate.

## Output formats

`--format table` (default), `--format json`, and `--format csv` are all
supported, and can be combined with `--output <file>` to write the
report to disk instead of stdout.

### Examples

```
vc-expiry-watch ./credentials --recursive --format json
vc-expiry-watch ./credentials --recursive --format csv --output report.csv
vc-expiry-watch ./credentials --revocation-list ./revocation-list.json
```

## Config file

Place a `.vcexpiryrc.json` in your working directory to set defaults:

```json
{
  "days": 45,
  "revocationList": "./revocation-list.json",
  "format": "json",
  "recursive": true
}
```

Any CLI flag you pass explicitly overrides the matching config value.

## Fetching a remote status list (optional, untested live)

`src/lib/fetchStatusList.js` is a thin wrapper around the global `fetch`
API for pulling a real `StatusList2021Credential` from a live HTTPS
endpoint. It is deliberately **not** covered by the automated test suite
or CI, since those only ever touch local fixture files. Wire its result
into `checkRevocation` yourself if you need live status-list checks.

## Troubleshooting

- **"Cannot read file"** — the path passed doesn't exist or isn't readable.
- **"Malformed JSON"** — the `.json` credential file isn't valid JSON.
- **"Malformed JWT"** — the `.jwt` file isn't a well-formed 3-part JWT.
- **"Unrecognized revocation list format"** — the file passed to
  `--revocation-list` is neither a `{ "revoked": [...] }` list nor a
  `StatusList2021Credential` with an `encodedList`.

## FAQ

**Does this verify cryptographic signatures?**
No. It only checks expiry, structure, and revocation against local
data. Pair it with a real VC verification library for signature checks.

**Does it call any live network endpoints during tests?**
No. All tests run against local fixture files. `fetchStatusList.js` is
the one optional exception, and it is never exercised by the test suite.

**What happens if I point it at a directory with no `.json`/`.jwt` files?**
The CLI exits with an error and a non-zero status code.

## Real test run

A real, unedited run of `npm test` against this repo (68 passing
assertions, `node --test` runner). One CLI test intentionally triggers
the "no credential files found" error path and the `--help`/unknown-flag
diagnostic text; that incidental stdout has been trimmed here for
readability, but no test result was altered or fabricated.

```
> vc-expiry-watch@1.0.0 test
> node --test

✔ CLI exits 0 for an all-valid directory (125.166ms)
✔ CLI exits non-zero when an expired credential is present (145.9392ms)
✔ CLI flags take precedence over .vcexpiryrc.json defaults (207.1061ms)
✔ CLI --output writes the report to a file (108.9385ms)
✔ CLI --version prints the package.json version (100.2633ms)
✔ CLI --help prints usage text (84.7198ms)
✔ CLI reports an error for an unrecognized flag (93.4882ms)
✔ CLI module exports run() and internal helpers for direct testing (12.0563ms)
✔ CLI --quiet suppresses the report but still sets the exit code (100.1547ms)
✔ CLI errors when the target directory has no credential files (99.1292ms)
✔ loadConfig returns {} when no config file exists (2.5249ms)
✔ loadConfig reads .vcexpiryrc.json when present (3.8678ms)
✔ loadConfig returns {} for malformed config JSON (9.9816ms)
✔ CLI-provided flags win over config file values (documented precedence) (0.2635ms)
✔ checkExpiry flags an expired credential (3.0724ms)
✔ checkExpiry flags a valid credential (1.854ms)
✔ checkExpiry flags an upcoming expiry within the default 30-day window (2.0045ms)
✔ checkExpiry reports no-expiry when expirationDate is absent (1.218ms)
✔ checkExpiry supports a numeric JWT exp claim (0.281ms)
✔ checkExpiry treats a credential expiring exactly at the day-threshold boundary as upcoming (0.6164ms)
✔ formatJson produces valid parseable JSON (1.4207ms)
✔ formatTable pads columns and includes a header separator (0.31ms)
✔ formatTable snapshot: two rows render as a stable 4-line block (0.1216ms)
✔ formatCsv emits a header row and one row per result (0.2501ms)
✔ escapeCsv wraps values containing commas or quotes (0.1214ms)
✔ test\helpers.js (244.288ms)
✔ src/index.js exports the full programmatic API (0.8107ms)
✔ library API can evaluate a fixture end-to-end (1.7656ms)
✔ library API buildReport matches CLI-level behavior for a mixed fixture set (2.1644ms)
✔ end-to-end: expiry + structure + revocation combine into one status per file (6.3677ms)
✔ end-to-end: a revoked-and-expired credential is reported as revoked (2.0811ms)
✔ end-to-end: buildReport summary counts match the sorted results (3.6336ms)
✔ validateIssuer accepts a did:web string (1.8506ms)
✔ validateIssuer accepts an object with a DID id (0.3491ms)
✔ validateIssuer rejects a plain non-DID, non-URL string (0.2182ms)
✔ validateIssuer accepts a did:web issuer object loaded from a fixture (4.4718ms)
✔ validateIssuer accepts did:key and did:ion issuers (1.5815ms)
✔ decodeJwt decodes header and payload (1.0583ms)
✔ base64UrlDecode round-trips base64url text (0.2459ms)
✔ decodeJwt throws VCError on malformed JWT (0.6369ms)
✔ decodeJwt throws VCError when the payload segment is not valid base64url JSON (0.2264ms)
✔ loadCredential parses a valid JSON-LD credential (4.1506ms)
✔ loadCredential throws VCError for a missing file (1.0207ms)
✔ loadCredential detects and decodes a JWT-VC credential (0.7842ms)
✔ loadCredential throws VCError for malformed JSON (2.5652ms)
✔ buildReport summarizes multiple credential files (7.7518ms)
✔ checkRevocation flags a credential present in the simple revoked list (6.643ms)
✔ checkRevocation passes a credential not in the list (3.6463ms)
✔ checkRevocation decodes a StatusList2021 bitstring and flags a set bit (9.8966ms)
✔ checkRevocation raises on out-of-range statusListIndex (6.3334ms)
✔ loadRevocationList accepts an empty "revoked" array (3.5705ms)
✔ isRevokedByIndex reuses the decoded bitstring across repeated calls (1.8276ms)
✔ isRevokedByIndex error message reports the bitstring bit length (3.7716ms)
✔ loadRevocationList auto-detects the "simple" format (3.8963ms)
✔ loadRevocationList auto-detects the StatusList2021 format (5.7913ms)
✔ loadRevocationList handles a second StatusList2021 fixture with a different bit index (5.4891ms)
✔ findCredentialFiles returns a single file as-is (2.2299ms)
✔ findCredentialFiles lists credential files in a directory (non-recursive) (0.7902ms)
✔ findCredentialFiles recurses into subdirectories when recursive:true (0.6385ms)
✔ findCredentialFiles does not recurse by default (0.4586ms)
✔ findCredentialFiles throws for a nonexistent path (1.4727ms)
✔ validateStructure passes a well-formed credential (4.9043ms)
✔ validateStructure reports missing required fields (2.9438ms)
✔ validateStructure accepts an array of credentialSubject objects (12.8277ms)
✔ validateStructure accepts @context as a single string (2.7145ms)
✔ validateStructure does not falsely flag nested credentialSubject arrays with valid objects (4.7798ms)
✔ validateStructure flags a credential missing @context entirely (1.1436ms)
✔ validateStructure flags a credential missing issuanceDate (9.2576ms)
ℹ tests 68
ℹ suites 0
ℹ pass 68
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 1217.1537
```

## Example data used in this README

The hero screenshot above scans four fixtures under
`examples/credentials/`. Here is `valid.json`, one of those four — a
small, fictional JSON-LD credential used purely as mock test data, not
a real person's or organization's credential:

```json
{
  "@context": ["https://www.w3.org/2018/credentials/v1"],
  "id": "urn:uuid:d1d1d1d1-0001-0001-0001-000000000001",
  "type": ["VerifiableCredential", "AlumniCredential"],
  "issuer": "did:web:example.edu",
  "issuanceDate": "2024-01-01T00:00:00Z",
  "expirationDate": "2031-01-01T00:00:00Z",
  "credentialSubject": { "id": "did:example:demo1", "alumniOf": "Example University" }
}
```

## Architecture

```
bin/vc-expiry-watch.js   -> thin executable, delegates to src/cli.js
src/cli.js               -> argument parsing, option resolution, output
src/index.js             -> programmatic library API
src/lib/parse.js         -> JSON-LD / JWT-VC loading and format detection
src/lib/structure.js     -> required-field + issuer + type validation
src/lib/expiry.js        -> expirationDate / exp-claim status logic
src/lib/revocation.js    -> simple-list / StatusList2021 revocation checks
src/lib/scan.js          -> file/directory resolution
src/lib/report.js        -> combines the above into one prioritized status
src/lib/formatters/*     -> table / json / csv rendering
```

## Acknowledgments

Built against the [W3C Verifiable Credentials Data Model](https://www.w3.org/TR/vc-data-model/),
the [W3C DID Core](https://www.w3.org/TR/did-core/) specification, and the
[StatusList2021](https://w3c.github.io/vc-status-list-2021/) revocation
mechanism. This project is an independent utility and is not affiliated
with the W3C.

## Tags

`verifiable-credentials` `did` `digital-identity` `w3c` `cli`

## License

MIT — see [LICENSE](LICENSE).
