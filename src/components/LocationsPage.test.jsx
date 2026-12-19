import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router';
import { describe, expect, it, vi } from 'vitest';
import { getLocations } from '../api/locations.js';
import LocationsPage from './LocationsPage.jsx';

vi.mock('../api/locations.js', () => ({ getLocations: vi.fn() }));

describe('LocationsPage', () => {
  it('показує локації з типом, виміром і кількістю мешканців; гортає сторінки', async () => {
    const user = userEvent.setup();
    getLocations.mockResolvedValue({
      info: { count: 1, pages: 7 },
      results: [{ id: 1, name: 'Earth (C-137)', type: 'Planet', dimension: 'Dimension C-137', residents: ['a', 'b'] }],
    });
    render(
      <MemoryRouter>
        <LocationsPage />
      </MemoryRouter>,
    );

    const [card] = await screen.findAllByRole('listitem');
    expect(within(card).getByRole('heading', { name: 'Earth (C-137)' })).toBeInTheDocument();
    expect(within(card).getByText('Planet')).toBeInTheDocument();
    expect(within(card).getByText('Dimension C-137')).toBeInTheDocument();
    expect(within(card).getByText('2')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Вперед' }));
    expect(getLocations).toHaveBeenLastCalledWith({ page: 2 });
  });
});
