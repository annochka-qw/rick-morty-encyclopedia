import { render, screen, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { describe, expect, it, vi } from 'vitest';
import { getEpisodes } from '../api/episodes.js';
import EpisodesPage from './EpisodesPage.jsx';

vi.mock('../api/episodes.js', () => ({ getEpisodes: vi.fn() }));

describe('EpisodesPage', () => {
  it('показує епізоди з кодом, датою виходу і кількістю персонажів', async () => {
    getEpisodes.mockResolvedValue({
      info: { count: 1, pages: 3 },
      results: [{ id: 1, name: 'Pilot', episode: 'S01E01', air_date: 'December 2, 2013', characters: ['a', 'b', 'c'] }],
    });
    render(
      <MemoryRouter initialEntries={['/?page=2']}>
        <EpisodesPage />
      </MemoryRouter>,
    );

    const [card] = await screen.findAllByRole('listitem');
    expect(getEpisodes).toHaveBeenCalledWith({ page: 2 });
    expect(within(card).getByRole('heading', { name: 'Pilot' })).toBeInTheDocument();
    expect(within(card).getByText('S01E01')).toBeInTheDocument();
    expect(within(card).getByText('December 2, 2013')).toBeInTheDocument();
    expect(within(card).getByText('3')).toBeInTheDocument();
  });
});
