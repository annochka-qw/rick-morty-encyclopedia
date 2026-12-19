import { buildQuery } from '../utils/buildQuery.js';
import { isValidId } from '../utils/parseId.js';
import { API_URL, INVALID_RESPONSE_MESSAGE, requestJson, requestPage } from './client.js';

/** Fetches a page of episodes. A 404 returns an empty result. */
export function getEpisodes({ page } = {}) {
  return requestPage(`${API_URL}/episode${buildQuery({ page })}`);
}

/**
 * Fetches several episodes in one request (/episode/1,2,3).
 * The API returns an object for a single id and an array for several,
 * so the result is always normalised to an array.
 */
export async function getEpisodesByIds(ids) {
  const validIds = [...new Set(ids.filter(isValidId).map(Number))];
  if (validIds.length === 0) return [];

  const data = await requestJson(`${API_URL}/episode/${validIds.join(',')}`);
  if (data === null) return [];

  const list = Array.isArray(data) ? data : [data];
  if (!list.every((item) => item && typeof item === 'object' && typeof item.name === 'string')) {
    throw new Error(INVALID_RESPONSE_MESSAGE);
  }
  return list;
}
