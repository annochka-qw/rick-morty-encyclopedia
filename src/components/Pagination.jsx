import { getPageRange } from '../utils/getPageRange.js';

export default function Pagination({ page, totalPages, onPageChange }) {
  const { current, total, hasPrev, hasNext } = getPageRange(page, totalPages);

  return (
    <nav className="pagination" aria-label="Пагінація">
      <button type="button" disabled={!hasPrev} onClick={() => onPageChange(current - 1)}>
        Назад
      </button>
      <span>
        Сторінка {current} з {total}
      </span>
      <button type="button" disabled={!hasNext} onClick={() => onPageChange(current + 1)}>
        Вперед
      </button>
    </nav>
  );
}
