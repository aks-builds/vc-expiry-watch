'use strict';

const path = require('path');

function fixture(...parts) {
  return path.join(__dirname, 'fixtures', ...parts);
}

module.exports = { fixture };
