import { describe, expect, it } from 'vitest';
import { buildQuery } from './buildQuery.js';

describe('buildQuery', () => {
  it('формує рядок з усіх параметрів', () => {
    expect(buildQuery({ name: 'rick', status: 'alive', page: 2 })).toBe(
      '?name=rick&status=alive&page=2',
    );
  });

  it('пропускає порожні параметри', () => {
    expect(buildQuery({ name: '', status: undefined, page: 3 })).toBe('?page=3');
    expect(buildQuery({ name: '   ', status: '', page: null })).toBe('');
    expect(buildQuery()).toBe('');
  });

  it('кодує спецсимволи в імені', () => {
    expect(buildQuery({ name: 'Mr. Poopy & Butthole?' })).toBe(
      '?name=Mr.%20Poopy%20%26%20Butthole%3F',
    );
  });

  it('пропускає статус, якого немає у списку дозволених', () => {
    expect(buildQuery({ name: 'rick', status: 'zombie' })).toBe('?name=rick');
    expect(buildQuery({ status: 'all' })).toBe('');
  });

  it('нормалізує регістр і пробіли статусу', () => {
    expect(buildQuery({ status: ' Dead ' })).toBe('?status=dead');
  });

  it('ігнорує некоректний номер сторінки', () => {
    expect(buildQuery({ name: 'morty', page: 0 })).toBe('?name=morty');
    expect(buildQuery({ name: 'morty', page: 'abc' })).toBe('?name=morty');
  });
});
