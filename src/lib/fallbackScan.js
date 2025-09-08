'use strict';

// Temporary single-file resolver until directory scanning lands.
function findFilesFallback(target) {
  return [target];
}

module.exports = { findFilesFallback };
