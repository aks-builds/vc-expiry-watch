'use strict';

// All comparisons are done using getTime() (UTC epoch millis) so that the
// local timezone of the machine running the CLI never affects the result.
function parseDate(value) {
  if (value === undefined || value === null) return null;
  if (typeof value === 'number') {
    return new Date(value * 1000);
  }
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return null;
  return d;
}

function daysBetween(from, to) {
  const ms = to.getTime() - from.getTime();
  return ms / (1000 * 60 * 60 * 24);
}

module.exports = { parseDate, daysBetween };
