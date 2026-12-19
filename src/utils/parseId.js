/** True for a positive integer id given as a number or a digits-only string. */
export function isValidId(value) {
  if (typeof value === 'number') return Number.isSafeInteger(value) && value > 0;
  if (typeof value === 'string') return /^[1-9]\d{0,8}$/.test(value);
  return false;
}

/** Extracts the trailing numeric id from an API resource URL, or null. */
export function idFromUrl(url) {
  if (typeof url !== 'string') return null;
  const match = url.match(/\/(\d+)\/?$/);
  return match && isValidId(match[1]) ? Number(match[1]) : null;
}
