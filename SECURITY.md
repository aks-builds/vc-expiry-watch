# Security

`vc-expiry-watch` performs no cryptographic signature verification and
does not resolve DID documents. It only inspects local, already-trusted
credential files for:

- expiry (`expirationDate` / JWT `exp`)
- structural completeness
- revocation status against a locally-provided fixture

Do not treat a "valid" report from this tool as proof that a
credential's signature is authentic — pair it with a real VC
verification library (e.g. one implementing `did-jwt-vc` or
`vc-js`/`jsonld-signatures`) for that.

To report a security issue, please open a private security advisory on
GitHub rather than a public issue.
