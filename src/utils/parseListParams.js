import { ALLOWED_STATUSES } from './buildQuery.js';
import { isValidId } from './parseId.js';

/**
 * Reads list filters from URL search params and validates them:
 * unknown statuses are dropped, a page that is not a positive integer becomes 1.
 */
export function parseListParams(searchParams) {
  const name = (searchParams.get('name') ?? '').trim();

  const rawStatus = (searchParams.get('status') ?? '').trim().toLowerCase();
  const status = ALLOWED_STATUSES.includes(rawStatus) ? rawStatus : '';

  const rawPage = searchParams.get('page') ?? '';
  const page = isValidId(rawPage) ? Number(rawPage) : 1;

  return { name, status, page };
}

/** Builds URL search params, leaving out defaults so URLs stay short. */
export function toListParams({ name, status, page }) {
  const params = {};
  if (name) params.name = name;
  if (status) params.status = status;
  if (page > 1) params.page = String(page);
  return params;
}
