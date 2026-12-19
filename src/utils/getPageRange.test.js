import { describe, expect, it } from 'vitest';
import { getPageRange } from './getPageRange.js';

describe('getPageRange', () => {
  it('на першій сторінці немає «Назад»', () => {
    expect(getPageRange(1, 42)).toEqual({ current: 1, total: 42, hasPrev: false, hasNext: true });
  });

  it('на останній сторінці немає «Вперед»', () => {
    expect(getPageRange(42, 42)).toEqual({ current: 42, total: 42, hasPrev: true, hasNext: false });
  });

  it('у середині доступні обидва напрямки', () => {
    expect(getPageRange(5, 42)).toMatchObject({ hasPrev: true, hasNext: true });
  });

  it('обмежує current діапазоном [1, total]', () => {
    expect(getPageRange(100, 3).current).toBe(3);
    expect(getPageRange(-2, 3).current).toBe(1);
  });

  it('одна або нуль сторінок — обидві кнопки заблоковані', () => {
    expect(getPageRange(1, 1)).toMatchObject({ hasPrev: false, hasNext: false });
    expect(getPageRange(1, 0)).toEqual({ current: 1, total: 1, hasPrev: false, hasNext: false });
  });
});
