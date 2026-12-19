import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import App from '../App.jsx';
import { getCharacters } from '../api/characters.js';

vi.mock('../api/characters.js', () => ({ getCharacters: vi.fn(), getCharacter: vi.fn() }));

const place = (name) => ({ name, url: '' });
const rick = { id: 1, name: 'Rick Sanchez', status: 'Alive', species: 'Human', image: 'rick.png', origin: place('Earth (C-137)'), location: place('Citadel of Ricks') };
const morty = { id: 2, name: 'Morty Smith', status: 'Alive', species: 'Human', image: 'morty.png', origin: place('unknown'), location: place('Citadel of Ricks') };
const birdperson = { id: 47, name: 'Birdperson', status: 'Dead', species: 'Alien', image: 'bp.png', origin: place('Bird World'), location: place('Planet Squanch') };

function page(results, pages = 3) {
  return { info: { count: results.length, pages, next: null, prev: null }, results };
}

function renderApp(url = '/') {
  return render(
    <MemoryRouter initialEntries={[url]}>
      <App />
    </MemoryRouter>,
  );
}

describe('CharactersPage', () => {
  beforeEach(() => {
    getCharacters.mockReset();
  });

  it('під час завантаження видно індикатор, після відповіді — картки', async () => {
    getCharacters.mockResolvedValue(page([rick, morty]));
    renderApp();

    expect(screen.getByRole('status')).toHaveTextContent('Завантаження');

    const cards = await screen.findAllByRole('listitem');
    expect(cards).toHaveLength(2);
    expect(screen.getByRole('link', { name: 'Rick Sanchez' })).toHaveAttribute('href', '/character/1');
    expect(within(cards[0]).getByText('Earth (C-137)')).toBeInTheDocument();
    expect(screen.queryByRole('status')).not.toBeInTheDocument();
  });

  it('введення в пошук і натискання «Знайти» запускає запит з іменем', async () => {
    const user = userEvent.setup();
    getCharacters.mockResolvedValue(page([rick, morty]));
    renderApp();
    await screen.findAllByRole('listitem');

    getCharacters.mockResolvedValue(page([rick], 1));
    await user.type(screen.getByLabelText("Ім'я"), 'rick');
    await user.click(screen.getByRole('button', { name: 'Знайти' }));

    expect(getCharacters).toHaveBeenLastCalledWith({ name: 'rick', status: '', page: 1 });
    expect(await screen.findAllByRole('listitem')).toHaveLength(1);
  });

  it('пошук спрацьовує і після натискання Enter', async () => {
    const user = userEvent.setup();
    getCharacters.mockResolvedValue(page([rick]));
    renderApp();
    await screen.findAllByRole('listitem');

    await user.type(screen.getByLabelText("Ім'я"), 'morty{Enter}');

    expect(getCharacters).toHaveBeenLastCalledWith({ name: 'morty', status: '', page: 1 });
  });

  it('зміна фільтра статусу оновлює список', async () => {
    const user = userEvent.setup();
    getCharacters.mockResolvedValue(page([rick, morty]));
    renderApp();
    await screen.findAllByRole('listitem');

    getCharacters.mockResolvedValue(page([birdperson], 1));
    await user.selectOptions(screen.getByLabelText('Статус'), 'dead');

    expect(getCharacters).toHaveBeenLastCalledWith({ name: '', status: 'dead', page: 1 });
    const cards = await screen.findAllByRole('listitem');
    expect(cards).toHaveLength(1);
    expect(within(cards[0]).getByText(/Мертвий/)).toBeInTheDocument();
  });

  it('«Назад» заблокована на першій сторінці, «Вперед» змінює сторінку', async () => {
    const user = userEvent.setup();
    getCharacters.mockResolvedValue(page([rick, morty], 3));
    renderApp();
    await screen.findAllByRole('listitem');

    expect(screen.getByRole('button', { name: 'Назад' })).toBeDisabled();
    expect(screen.getByText('Сторінка 1 з 3')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Вперед' }));

    expect(getCharacters).toHaveBeenLastCalledWith({ name: '', status: '', page: 2 });
    expect(await screen.findByText('Сторінка 2 з 3')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Назад' })).toBeEnabled();
  });

  it('порожній результат показує повідомлення', async () => {
    getCharacters.mockResolvedValue(page([], 0));
    renderApp();

    expect(await screen.findByText('Нічого не знайдено')).toBeInTheDocument();
    expect(screen.queryByRole('listitem')).not.toBeInTheDocument();
  });

  it('помилка мережі показує alert, «Повторити» повторює запит', async () => {
    const user = userEvent.setup();
    getCharacters.mockRejectedValueOnce(new Error('Failed to fetch'));
    renderApp();

    const alert = await screen.findByRole('alert');
    expect(alert).toHaveTextContent('Не вдалося завантажити');

    getCharacters.mockResolvedValue(page([rick]));
    await user.click(within(alert).getByRole('button', { name: 'Повторити' }));

    expect(getCharacters).toHaveBeenCalledTimes(2);
    expect(await screen.findAllByRole('listitem')).toHaveLength(1);
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
  });

  it('фільтри з URL валідуються: невідомий статус і некоректна сторінка відкидаються', async () => {
    getCharacters.mockResolvedValue(page([rick]));
    renderApp('/?name=%20rick%20&status=zombie&page=abc');
    await screen.findAllByRole('listitem');

    expect(getCharacters).toHaveBeenCalledWith({ name: 'rick', status: '', page: 1 });
    expect(screen.getByLabelText('Статус')).toHaveValue('');
  });

  it('сторінка поза межами пропонує повернутися на першу', async () => {
    const user = userEvent.setup();
    getCharacters.mockResolvedValue(page([], 0));
    renderApp('/?page=999');

    await user.click(await screen.findByRole('button', { name: 'На першу сторінку' }));

    expect(getCharacters).toHaveBeenLastCalledWith({ name: '', status: '', page: 1 });
  });
});
