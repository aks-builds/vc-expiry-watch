'use strict';

const { parseDate, daysBetween } = require('./dateUtils');
const { STATUS, DEFAULT_DAYS_THRESHOLD } = require('./constants');

function checkExpiry(document, options = {}) {
  const days = options.days ?? DEFAULT_DAYS_THRESHOLD;
  const now = options.now ?? new Date();

  const rawExpiry = document.expirationDate ?? document.exp;
  const expirationDate = parseDate(rawExpiry);

  if (!expirationDate) {
    return { status: STATUS.NO_EXPIRY, expirationDate: null, daysRemaining: null };
  }

  const remaining = daysBetween(now, expirationDate);
  if (remaining < 0) {
    return { status: STATUS.EXPIRED, expirationDate, daysRemaining: Math.floor(remaining) };
  }
  if (remaining <= days) {
    return { status: STATUS.UPCOMING, expirationDate, daysRemaining: Math.floor(remaining) };
  }
  return { status: STATUS.VALID, expirationDate, daysRemaining: Math.floor(remaining) };
}

module.exports = { checkExpiry };
