import { describe, expect, it } from 'vitest';
import { FALLBACK_STATUS, formatStatus } from './formatStatus.js';

describe('formatStatus', () => {
  it('перекладає відомі статуси українською', () => {
    expect(formatStatus('Alive')).toBe('Живий');
    expect(formatStatus('Dead')).toBe('Мертвий');
    expect(formatStatus('unknown')).toBe('Невідомо');
  });

  it('не залежить від регістру', () => {
    expect(formatStatus('ALIVE')).toBe('Живий');
  });

  it('повертає запасний варіант для невідомого значення', () => {
    expect(formatStatus('zombie')).toBe(FALLBACK_STATUS);
    expect(formatStatus(undefined)).toBe(FALLBACK_STATUS);
  });
});
