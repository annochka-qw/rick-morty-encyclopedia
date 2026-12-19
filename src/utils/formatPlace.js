export const UNKNOWN_PLACE = 'Невідомо';

/** Returns a place/type/dimension name, or "Невідомо" for empty and "unknown" values. */
export function formatPlace(value) {
  if (typeof value !== 'string') return UNKNOWN_PLACE;
  const trimmed = value.trim();
  if (!trimmed || trimmed.toLowerCase() === 'unknown') return UNKNOWN_PLACE;
  return trimmed;
}
