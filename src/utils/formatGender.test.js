import { describe, expect, it } from 'vitest';
import { FALLBACK_GENDER, formatGender } from './formatGender.js';

describe('formatGender', () => {
  it('перекладає стать українською без урахування регістру', () => {
    expect(formatGender('Female')).toBe('Жіноча');
    expect(formatGender('MALE')).toBe('Чоловіча');
    expect(formatGender('Genderless')).toBe('Безстатевий');
  });

  it('повертає запасний варіант для невідомого значення', () => {
    expect(formatGender('robot')).toBe(FALLBACK_GENDER);
    expect(formatGender(null)).toBe(FALLBACK_GENDER);
  });
});
