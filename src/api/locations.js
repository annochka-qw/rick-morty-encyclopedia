import { buildQuery } from '../utils/buildQuery.js';
import { API_URL, requestPage } from './client.js';

/** Fetches a page of locations. A 404 returns an empty result. */
export function getLocations({ page } = {}) {
  return requestPage(`${API_URL}/location${buildQuery({ page })}`);
}
