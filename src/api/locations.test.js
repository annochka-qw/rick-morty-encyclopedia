import { beforeEach, describe, expect, it, vi } from 'vitest';
import { API_URL } from './client.js';
import { getLocations } from './locations.js';

const ok = (body) => ({ ok: true, status: 200, json: () => Promise.resolve(body) });

describe('getLocations', () => {
  beforeEach(() => {
    vi.stubGlobal('fetch', vi.fn());
  });

  it('запитує сторінку локацій і повертає список', async () => {
    fetch.mockResolvedValue(ok({ info: { count: 126, pages: 7 }, results: [{ id: 1, name: 'Earth (C-137)' }] }));

    const data = await getLocations({ page: 2 });

    expect(fetch).toHaveBeenCalledWith(`${API_URL}/location?page=2`);
    expect(data.results[0].name).toBe('Earth (C-137)');
  });

  it('500 кидає помилку', async () => {
    fetch.mockResolvedValue({ ok: false, status: 500, json: () => Promise.resolve({}) });

    await expect(getLocations()).rejects.toThrow('500');
  });
});
