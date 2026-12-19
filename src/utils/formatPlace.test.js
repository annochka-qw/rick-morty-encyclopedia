import { describe, expect, it } from 'vitest';
import { formatPlace, UNKNOWN_PLACE } from './formatPlace.js';

describe('formatPlace', () => {
  it('повертає назву місця без зайвих пробілів', () => {
    expect(formatPlace(' Earth (C-137) ')).toBe('Earth (C-137)');
  });

  it('порожнє значення та «unknown» стають «Невідомо»', () => {
    expect(formatPlace('unknown')).toBe(UNKNOWN_PLACE);
    expect(formatPlace('Unknown')).toBe(UNKNOWN_PLACE);
    expect(formatPlace('')).toBe(UNKNOWN_PLACE);
    expect(formatPlace(undefined)).toBe(UNKNOWN_PLACE);
  });
});
