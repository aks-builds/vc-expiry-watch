'use strict';

const { parseDate, daysBetween } = require('./dateUtils');

function checkExpiry(document, options = {}) {
  const now = options.now ?? new Date();
  const expirationDate = parseDate(document.expirationDate);

  if (!expirationDate) {
    return { status: 'no-expiry', expirationDate: null, daysRemaining: null };
  }

  const remaining = daysBetween(now, expirationDate);
  if (remaining < 0) {
    return { status: 'expired', expirationDate, daysRemaining: Math.floor(remaining) };
  }
  return { status: 'valid', expirationDate, daysRemaining: Math.floor(remaining) };
}

module.exports = { checkExpiry };
