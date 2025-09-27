'use strict';

const { STATUS } = require('./constants');

const STATUS_PRIORITY = [
  STATUS.REVOKED,
  STATUS.INVALID,
  STATUS.EXPIRED,
  STATUS.UPCOMING,
  STATUS.NO_EXPIRY,
  STATUS.VALID,
];

module.exports = { STATUS, STATUS_PRIORITY };
