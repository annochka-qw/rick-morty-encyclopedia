export const ALLOWED_STATUSES = ['alive', 'dead', 'unknown'];

/**
 * Builds the query string for the API.
 * Empty values are skipped, status must be one of ALLOWED_STATUSES,
 * special characters are encoded with encodeURIComponent.
 * @returns {string} '' or '?name=...&status=...&page=...'
 */
export function buildQuery({ name, status, page } = {}) {
  const params = [];

  const trimmedName = typeof name === 'string' ? name.trim() : '';
  if (trimmedName) params.push(['name', trimmedName]);

  const normalizedStatus = typeof status === 'string' ? status.trim().toLowerCase() : '';
  if (ALLOWED_STATUSES.includes(normalizedStatus)) params.push(['status', normalizedStatus]);

  const pageNumber = Number(page);
  if (Number.isInteger(pageNumber) && pageNumber > 0) params.push(['page', String(pageNumber)]);

  if (params.length === 0) return '';

  return (
    '?' +
    params.map(([key, value]) => `${key}=${encodeURIComponent(value)}`).join('&')
  );
}
