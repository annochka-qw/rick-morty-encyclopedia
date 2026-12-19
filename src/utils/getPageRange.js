/**
 * Returns valid pagination bounds.
 * total < 1 is treated as a single page; current is clamped to [1, total].
 * @returns {{ current: number, total: number, hasPrev: boolean, hasNext: boolean }}
 */
export function getPageRange(current, total) {
  const safeTotal = Number.isFinite(total) && total >= 1 ? Math.floor(total) : 1;
  const rawCurrent = Number.isFinite(current) ? Math.floor(current) : 1;
  const safeCurrent = Math.min(Math.max(rawCurrent, 1), safeTotal);

  return {
    current: safeCurrent,
    total: safeTotal,
    hasPrev: safeCurrent > 1,
    hasNext: safeCurrent < safeTotal,
  };
}
