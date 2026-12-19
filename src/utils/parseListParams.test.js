import { describe, expect, it } from 'vitest';
import { parseListParams, toListParams } from './parseListParams.js';

const parse = (query) => parseListParams(new URLSearchParams(query));

describe('parseListParams', () => {
  it('читає коректні параметри', () => {
    expect(parse('name=rick&status=Alive&page=3')).toEqual({ name: 'rick', status: 'alive', page: 3 });
  });

  it('відкидає невідомий статус і некоректну сторінку', () => {
    expect(parse('status=zombie&page=-2')).toEqual({ name: '', status: '', page: 1 });
    expect(parse('page=abc')).toMatchObject({ page: 1 });
  });
});

describe('toListParams', () => {
  it('не додає значень за замовчуванням', () => {
    expect(toListParams({ name: '', status: '', page: 1 })).toEqual({});
    expect(toListParams({ name: 'rick', status: 'dead', page: 2 })).toEqual({ name: 'rick', status: 'dead', page: '2' });
  });
});
