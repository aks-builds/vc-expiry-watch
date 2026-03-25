# Contributing to vc-expiry-watch

Thanks for considering a contribution.

## Development

```
git clone https://github.com/aks-builds/vc-expiry-watch.git
cd vc-expiry-watch
npm test
```

There are no runtime dependencies and no build step: the CLI runs
directly from `bin/vc-expiry-watch.js`, and tests use Node's built-in
`node:test` runner.

## Adding a fixture

New credential fixtures live under `test/fixtures/<category>/`. Keep
dates in fixtures fixed (not relative to the real clock) and pass an
explicit `now` to `checkExpiry`/`buildReport` in tests so results stay
deterministic over time.

## Style

- No new runtime dependencies without discussion.
- Every new `src/lib` module should ship with a matching `test/*.test.js`.
