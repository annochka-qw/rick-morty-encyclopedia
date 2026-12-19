const GENDER_LABELS = {
  female: 'Жіноча',
  male: 'Чоловіча',
  genderless: 'Безстатевий',
  unknown: 'Невідомо',
};

export const FALLBACK_GENDER = 'Невідомо';

/** Returns the Ukrainian label for a character gender. */
export function formatGender(gender) {
  if (typeof gender !== 'string') return FALLBACK_GENDER;
  return GENDER_LABELS[gender.trim().toLowerCase()] ?? FALLBACK_GENDER;
}
