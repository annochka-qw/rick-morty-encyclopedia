import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { describe, expect, it } from 'vitest';
import CharacterCard from './CharacterCard.jsx';

describe('CharacterCard', () => {
  it('показує фото, ім’я-посилання, статус, вид, походження й останнє місце', () => {
    const character = {
      id: 1,
      name: 'Rick Sanchez',
      status: 'Alive',
      species: 'Human',
      image: 'rick.png',
      origin: { name: 'Earth (C-137)' },
      location: { name: 'Citadel of Ricks' },
    };
    render(
      <MemoryRouter>
        <ul>
          <CharacterCard character={character} />
        </ul>
      </MemoryRouter>,
    );

    expect(screen.getByRole('img', { name: 'Rick Sanchez' })).toHaveAttribute('src', 'rick.png');
    expect(screen.getByRole('link', { name: 'Rick Sanchez' })).toHaveAttribute('href', '/character/1');
    expect(screen.getByText('Живий · Human')).toBeInTheDocument();
    expect(screen.getByText('Earth (C-137)')).toBeInTheDocument();
    expect(screen.getByText('Citadel of Ricks')).toBeInTheDocument();
  });

  it('порожнє походження показується як «Невідомо»', () => {
    const character = { id: 2, name: 'X', status: 'unknown', species: 'Alien', image: 'x.png', origin: { name: '' }, location: null };
    render(
      <MemoryRouter>
        <ul>
          <CharacterCard character={character} />
        </ul>
      </MemoryRouter>,
    );

    expect(screen.getAllByText('Невідомо')).toHaveLength(2);
  });
});
