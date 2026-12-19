import { buildQuery } from '../utils/buildQuery.js';
import { isValidId } from '../utils/parseId.js';
import { API_URL, INVALID_RESPONSE_MESSAGE, requestJson, requestPage } from './client.js';

export { API_URL, INVALID_RESPONSE_MESSAGE };

/**
 * Fetches a page of characters.
 * A 404 returns an empty result.
 * Other error statuses, network failures and malformed responses throw an Error.
 */
export function getCharacters({ name, status, page } = {}) {
  return requestPage(`${API_URL}/character${buildQuery({ name, status, page })}`);
}

/**
 * Fetches a single character by id.
 * Returns null when the character does not exist; rejects invalid ids without a request.
 */
export async function getCharacter(id) {
  if (!isValidId(id)) throw new Error('Некоректний ідентифікатор персонажа');

  const data = await requestJson(`${API_URL}/character/${id}`);
  if (data === null) return null;
  if (typeof data !== 'object' || data.id !== Number(id) || typeof data.name !== 'string') {
    throw new Error(INVALID_RESPONSE_MESSAGE);
  }
  return data;
}
