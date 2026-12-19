import { describe, expect, it } from 'vitest';
import { idFromUrl, isValidId } from './parseId.js';

describe('isValidId', () => {
  it('приймає додатні цілі числа та рядки з цифр', () => {
    expect(isValidId(1)).toBe(true);
    expect(isValidId('826')).toBe(true);
  });

  it('відхиляє нуль, відʼємні, дробові та нечислові значення', () => {
    for (const value of [0, -1, 1.5, '0', '01', 'abc', '1a', '', null, undefined]) {
      expect(isValidId(value)).toBe(false);
    }
  });
});

describe('idFromUrl', () => {
  it('дістає id з URL ресурсу', () => {
    expect(idFromUrl('https://rickandmortyapi.com/api/episode/28')).toBe(28);
  });

  it('повертає null для URL без id', () => {
    expect(idFromUrl('https://rickandmortyapi.com/api/location/')).toBeNull();
    expect(idFromUrl('')).toBeNull();
    expect(idFromUrl(undefined)).toBeNull();
  });
});
