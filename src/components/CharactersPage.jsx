import { useCallback } from 'react';
import { useSearchParams } from 'react-router';
import { getCharacters } from '../api/characters.js';
import { useRequest } from '../hooks/useRequest.js';
import { parseListParams, toListParams } from '../utils/parseListParams.js';
import CharacterList from './CharacterList.jsx';
import Pagination from './Pagination.jsx';
import RequestStatus from './RequestStatus.jsx';
import SearchBar from './SearchBar.jsx';

export default function CharactersPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  // Filters live in the URL, so they survive "Back" from a character page.
  const { name, status, page } = parseListParams(searchParams);

  const load = useCallback(() => getCharacters({ name, status, page }), [name, status, page]);
  const { loading, data, error, retry } = useRequest(load);

  const update = (next) => setSearchParams(toListParams({ name, status, page, ...next }));

  return (
    <>
      <SearchBar
        key={name}
        currentName={name}
        status={status}
        onSearch={(nextName) => update({ name: nextName, page: 1 })}
        onStatusChange={(nextStatus) => update({ status: nextStatus, page: 1 })}
      />
      <RequestStatus loading={loading} error={error} onRetry={retry} />
      {data && (
        <>
          {data.info.count > 0 && <p className="summary">Знайдено: {data.info.count}</p>}
          <CharacterList characters={data.results} />
          {data.results.length === 0 && page > 1 && (
            <p className="message">
              <button type="button" onClick={() => update({ page: 1 })}>
                На першу сторінку
              </button>
            </p>
          )}
          {data.results.length > 0 && (
            <Pagination
              page={page}
              totalPages={data.info.pages}
              onPageChange={(nextPage) => update({ page: nextPage })}
            />
          )}
        </>
      )}
    </>
  );
}
