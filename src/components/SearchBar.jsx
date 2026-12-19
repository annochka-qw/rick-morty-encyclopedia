import { useState } from 'react';

const STATUS_OPTIONS = [
  { value: '', label: 'Усі' },
  { value: 'alive', label: 'Живі' },
  { value: 'dead', label: 'Мертві' },
  { value: 'unknown', label: 'Невідомо' },
];

const EMPTY_NAME_HINT = "Введіть ім'я для пошуку";

export default function SearchBar({ currentName = '', status, onSearch, onStatusChange }) {
  const [name, setName] = useState(currentName);
  const [hint, setHint] = useState('');

  function handleSubmit(event) {
    event.preventDefault();
    const trimmed = name.trim();
    setName(trimmed);

    // An empty query only makes sense to reset a previous search.
    if (!trimmed && !currentName) {
      setHint(EMPTY_NAME_HINT);
      return;
    }

    setHint('');
    onSearch(trimmed);
  }

  function handleNameChange(event) {
    setName(event.target.value);
    if (hint) setHint('');
  }

  return (
    <form className="search" role="search" onSubmit={handleSubmit} noValidate>
      <div className="search__field">
        <label htmlFor="search-name">Ім'я</label>
        <input
          id="search-name"
          type="search"
          value={name}
          placeholder="Наприклад, Rick"
          aria-invalid={hint ? 'true' : 'false'}
          aria-describedby={hint ? 'search-name-hint' : undefined}
          onChange={handleNameChange}
        />
        {hint && (
          <span id="search-name-hint" className="search__hint">
            {hint}
          </span>
        )}
      </div>
      <button type="submit">Знайти</button>
      <label className="search__field">
        <span>Статус</span>
        <select value={status} onChange={(event) => onStatusChange(event.target.value)}>
          {STATUS_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </label>
    </form>
  );
}
