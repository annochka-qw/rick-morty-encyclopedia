import { beforeEach, describe, expect, it, vi } from 'vitest';
import { API_URL } from './client.js';
import { getEpisodes, getEpisodesByIds } from './episodes.js';

const ok = (body) => ({ ok: true, status: 200, json: () => Promise.resolve(body) });

describe('episodes API', () => {
  beforeEach(() => {
    vi.stubGlobal('fetch', vi.fn());
  });

  it('getEpisodes запитує потрібну сторінку', async () => {
    fetch.mockResolvedValue(ok({ info: { count: 51, pages: 3 }, results: [] }));

    await getEpisodes({ page: 3 });

    expect(fetch).toHaveBeenCalledWith(`${API_URL}/episode?page=3`);
  });

  it('getEpisodesByIds робить один запит на кілька id без дублів', async () => {
    fetch.mockResolvedValue(ok([{ id: 1, name: 'Pilot' }, { id: 2, name: 'Lawnmower Dog' }]));

    const episodes = await getEpisodesByIds([1, 2, 2, null]);

    expect(fetch).toHaveBeenCalledWith(`${API_URL}/episode/1,2`);
    expect(episodes).toHaveLength(2);
  });

  it('для одного id обʼєкт відповіді перетворюється на масив', async () => {
    fetch.mockResolvedValue(ok({ id: 1, name: 'Pilot' }));

    await expect(getEpisodesByIds([1])).resolves.toEqual([{ id: 1, name: 'Pilot' }]);
  });

  it('порожній список id не робить запиту', async () => {
    await expect(getEpisodesByIds([])).resolves.toEqual([]);
    expect(fetch).not.toHaveBeenCalled();
  });
});
