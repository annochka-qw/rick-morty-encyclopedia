import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import SearchBar from './SearchBar.jsx';

function renderSearchBar(props = {}) {
  const onSearch = vi.fn();
  render(<SearchBar status="" onSearch={onSearch} onStatusChange={vi.fn()} {...props} />);
  return { onSearch };
}

describe('SearchBar', () => {
  it('обрізає пробіли навколо імені перед пошуком', async () => {
    const user = userEvent.setup();
    const { onSearch } = renderSearchBar();

    await user.type(screen.getByLabelText("Ім'я"), '  rick  ');
    await user.click(screen.getByRole('button', { name: 'Знайти' }));

    expect(onSearch).toHaveBeenCalledWith('rick');
  });

  it('порожнє ім’я не надсилає запит і показує підказку', async () => {
    const user = userEvent.setup();
    const { onSearch } = renderSearchBar();

    await user.type(screen.getByLabelText("Ім'я"), '   ');
    await user.click(screen.getByRole('button', { name: 'Знайти' }));

    expect(onSearch).not.toHaveBeenCalled();
    expect(screen.getByText("Введіть ім'я для пошуку")).toBeInTheDocument();
    expect(screen.getByLabelText("Ім'я")).toHaveAttribute('aria-invalid', 'true');
  });

  it('підказка зникає, щойно користувач почав вводити', async () => {
    const user = userEvent.setup();
    renderSearchBar();

    await user.click(screen.getByRole('button', { name: 'Знайти' }));
    await user.type(screen.getByLabelText("Ім'я"), 'm');

    expect(screen.queryByText("Введіть ім'я для пошуку")).not.toBeInTheDocument();
  });

  it('порожній пошук скидає попередній фільтр за ім’ям', async () => {
    const user = userEvent.setup();
    const { onSearch } = renderSearchBar({ currentName: 'rick' });

    await user.clear(screen.getByLabelText("Ім'я"));
    await user.click(screen.getByRole('button', { name: 'Знайти' }));

    expect(onSearch).toHaveBeenCalledWith('');
  });
});
