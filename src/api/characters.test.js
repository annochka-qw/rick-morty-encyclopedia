import { beforeEach, describe, expect, it, vi } from 'vitest';
import { API_URL, getCharacter, getCharacters, INVALID_RESPONSE_MESSAGE } from './characters.js';

function mockResponse(status, body) {
  return {
    ok: status >= 200 && status < 300,
    status,
    json: () => Promise.resolve(body),
  };
}

describe('getCharacters', () => {
  beforeEach(() => {
    vi.stubGlobal('fetch', vi.fn());
  });

  it('успішна відповідь повертає список персонажів', async () => {
    const body = {
      info: { count: 1, pages: 1, next: null, prev: null },
      results: [{ id: 1, name: 'Rick Sanchez', status: 'Alive', species: 'Human', image: 'r.png' }],
    };
    fetch.mockResolvedValue(mockResponse(200, body));

    const data = await getCharacters({ page: 2 });

    expect(data.results).toHaveLength(1);
    expect(data.results[0].name).toBe('Rick Sanchez');
    expect(data.info.pages).toBe(1);
  });

  it('викликає fetch з очікуваним URL', async () => {
    fetch.mockResolvedValue(mockResponse(200, { info: { count: 0, pages: 0 }, results: [] }));

    await getCharacters({ name: 'rick', status: 'alive', page: 2 });

    expect(fetch).toHaveBeenCalledTimes(1);
    expect(fetch).toHaveBeenCalledWith(`${API_URL}/character?name=rick&status=alive&page=2`);
  });

  it('відповідь 404 дає порожній список, а не помилку', async () => {
    fetch.mockResolvedValue(mockResponse(404, { error: 'There is nothing here' }));

    const data = await getCharacters({ name: 'zzzz' });

    expect(data.results).toEqual([]);
    expect(data.info.count).toBe(0);
  });

  it('відповідь 500 кидає помилку', async () => {
    fetch.mockResolvedValue(mockResponse(500, {}));

    await expect(getCharacters()).rejects.toThrow('500');
  });

  it('відхилений fetch кидає помилку', async () => {
    fetch.mockRejectedValue(new TypeError('Failed to fetch'));

    await expect(getCharacters()).rejects.toThrow('Failed to fetch');
  });

  it('відповідь без масиву results кидає помилку', async () => {
    fetch.mockResolvedValue(mockResponse(200, { info: { count: 0, pages: 0 } }));

    await expect(getCharacters()).rejects.toThrow(INVALID_RESPONSE_MESSAGE);
  });

  it('відповідь без коректного info.pages кидає помилку', async () => {
    fetch.mockResolvedValue(mockResponse(200, { info: { pages: 'many' }, results: [] }));

    await expect(getCharacters()).rejects.toThrow(INVALID_RESPONSE_MESSAGE);
  });

  it('тіло, яке не є JSON, кидає помилку', async () => {
    fetch.mockResolvedValue({
      ok: true,
      status: 200,
      json: () => Promise.reject(new SyntaxError('Unexpected token <')),
    });

    await expect(getCharacters()).rejects.toThrow(INVALID_RESPONSE_MESSAGE);
  });
});

describe('getCharacter', () => {
  beforeEach(() => {
    vi.stubGlobal('fetch', vi.fn());
  });

  it('повертає персонажа за id', async () => {
    fetch.mockResolvedValue(mockResponse(200, { id: 1, name: 'Rick Sanchez' }));

    const character = await getCharacter('1');

    expect(fetch).toHaveBeenCalledWith(`${API_URL}/character/1`);
    expect(character.name).toBe('Rick Sanchez');
  });

  it('404 повертає null', async () => {
    fetch.mockResolvedValue(mockResponse(404, { error: 'Character not found' }));

    await expect(getCharacter(99999)).resolves.toBeNull();
  });

  it('некоректний id відхиляється без запиту', async () => {
    await expect(getCharacter('1; DROP')).rejects.toThrow('Некоректний ідентифікатор');
    await expect(getCharacter(-5)).rejects.toThrow('Некоректний ідентифікатор');
    expect(fetch).not.toHaveBeenCalled();
  });
});
