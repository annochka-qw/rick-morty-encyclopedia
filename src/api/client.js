export const API_URL = 'https://rickandmortyapi.com/api';

export const INVALID_RESPONSE_MESSAGE = 'Некоректна відповідь сервера';

/**
 * Sends a GET request and returns parsed JSON.
 * Returns null on 404; throws on other error statuses, network failures
 * and bodies that are not valid JSON.
 */
export async function requestJson(url) {
  const response = await fetch(url);

  if (response.status === 404) return null;

  if (!response.ok) {
    throw new Error(`Помилка сервера: ${response.status}`);
  }

  try {
    return await response.json();
  } catch {
    throw new Error(INVALID_RESPONSE_MESSAGE);
  }
}

/** Checks that a list response has the shape the UI relies on. */
export function isValidPage(data) {
  return (
    data !== null &&
    typeof data === 'object' &&
    Array.isArray(data.results) &&
    data.info !== null &&
    typeof data.info === 'object' &&
    Number.isInteger(data.info.pages) &&
    data.info.pages >= 0
  );
}

export const EMPTY_PAGE = Object.freeze({
  info: Object.freeze({ count: 0, pages: 0, next: null, prev: null }),
  results: Object.freeze([]),
});

/** Fetches a paginated list; 404 becomes an empty page. */
export async function requestPage(url) {
  const data = await requestJson(url);
  if (data === null) return { info: { ...EMPTY_PAGE.info }, results: [] };
  if (!isValidPage(data)) throw new Error(INVALID_RESPONSE_MESSAGE);
  return { info: data.info, results: data.results };
}
