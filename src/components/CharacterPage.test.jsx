import { render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { getCharacter } from '../api/characters.js';
import { getEpisodesByIds } from '../api/episodes.js';
import CharacterPage from './CharacterPage.jsx';

vi.mock('../api/characters.js', () => ({ getCharacter: vi.fn() }));
vi.mock('../api/episodes.js', () => ({ getEpisodesByIds: vi.fn() }));

const rick = {
  id: 1,
  name: 'Rick Sanchez',
  status: 'Alive',
  species: 'Human',
  type: '',
  gender: 'Male',
  image: 'rick.png',
  origin: { name: 'Earth (C-137)', url: 'https://rickandmortyapi.com/api/location/1' },
  location: { name: 'Citadel of Ricks', url: 'https://rickandmortyapi.com/api/location/3' },
  episode: ['https://rickandmortyapi.com/api/episode/1', 'https://rickandmortyapi.com/api/episode/2'],
};

function renderAt(url) {
  return render(
    <MemoryRouter initialEntries={[url]}>
      <Routes>
        <Route path="/character/:id" element={<CharacterPage />} />
      </Routes>
    </MemoryRouter>,
  );
}

describe('CharacterPage', () => {
  beforeEach(() => {
    getCharacter.mockReset();
    getEpisodesByIds.mockReset();
  });

  it('показує деталі: походження, останнє місце, стать і епізоди', async () => {
    getCharacter.mockResolvedValue(rick);
    getEpisodesByIds.mockResolvedValue([
      { id: 1, name: 'Pilot', episode: 'S01E01' },
      { id: 2, name: 'Lawnmower Dog', episode: 'S01E02' },
    ]);
    renderAt('/character/1');

    expect(await screen.findByRole('heading', { name: 'Rick Sanchez' })).toBeInTheDocument();
    expect(getCharacter).toHaveBeenCalledWith('1');
    expect(getEpisodesByIds).toHaveBeenCalledWith([1, 2]);
    expect(screen.getByText('Earth (C-137)')).toBeInTheDocument();
    expect(screen.getByText('Citadel of Ricks')).toBeInTheDocument();
    expect(screen.getByText('Чоловіча')).toBeInTheDocument();
    expect(screen.getByRole('list', { name: 'Епізоди персонажа' })).toHaveTextContent('Lawnmower Dog');
    expect(screen.getByRole('link', { name: /До списку/ })).toHaveAttribute('href', '/');
  });

  it('некоректний id з URL не надсилає запит', () => {
    renderAt('/character/abc');

    expect(screen.getByText('Некоректний ідентифікатор персонажа')).toBeInTheDocument();
    expect(getCharacter).not.toHaveBeenCalled();
  });

  it('неіснуючий персонаж показує повідомлення', async () => {
    getCharacter.mockResolvedValue(null);
    renderAt('/character/99999');

    expect(await screen.findByText('Персонажа не знайдено')).toBeInTheDocument();
    expect(getEpisodesByIds).not.toHaveBeenCalled();
  });
});
