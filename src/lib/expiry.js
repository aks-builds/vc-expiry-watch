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
  const remainingWhole = Math.floor(remaining);

  if (remaining < 0) {
    return { status: STATUS.EXPIRED, expirationDate, daysRemaining: remainingWhole };
  }
  // Use the whole-day count for the boundary comparison so a credential
  // expiring at exactly the N-day mark is still flagged "upcoming"
  // instead of slipping into "valid" due to sub-day floating point drift.
  if (remainingWhole <= days) {
    return { status: STATUS.UPCOMING, expirationDate, daysRemaining: remainingWhole };
  }
  return { status: STATUS.VALID, expirationDate, daysRemaining: remainingWhole };
}

module.exports = { checkExpiry };
