'use strict';

// Thin wrapper for fetching a remote StatusList2021 credential over HTTPS.
// This module is intentionally NOT exercised in CI or the automated test
// suite -- all automated tests validate revocation against local fixture
// files via revocation.js. It exists purely for optional, manual use
// against a real status-list endpoint.
async function fetchRemoteStatusList(url) {
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error(`Failed to fetch status list: ${res.status} ${res.statusText}`);
  }
  return res.json();
}

module.exports = { fetchRemoteStatusList };
