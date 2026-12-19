const STATUS_LABELS = {
  alive: 'Живий',
  dead: 'Мертвий',
  unknown: 'Невідомо',
};

export const FALLBACK_STATUS = 'Невідомий статус';

/** Returns the Ukrainian label for a character status. */
export function formatStatus(status) {
  if (typeof status !== 'string') return FALLBACK_STATUS;
  return STATUS_LABELS[status.trim().toLowerCase()] ?? FALLBACK_STATUS;
}
