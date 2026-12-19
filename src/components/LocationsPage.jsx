import { useCallback } from 'react';
import { useSearchParams } from 'react-router';
import { getLocations } from '../api/locations.js';
import { useRequest } from '../hooks/useRequest.js';
import { formatPlace } from '../utils/formatPlace.js';
import { parseListParams, toListParams } from '../utils/parseListParams.js';
import Pagination from './Pagination.jsx';
import RequestStatus from './RequestStatus.jsx';

export default function LocationsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { page } = parseListParams(searchParams);

  const load = useCallback(() => getLocations({ page }), [page]);
  const { loading, data, error, retry } = useRequest(load);

  return (
    <>
      <RequestStatus loading={loading} error={error} onRetry={retry} />
      {data && data.results.length === 0 && <p className="message">Нічого не знайдено</p>}
      {data && data.results.length > 0 && (
        <>
          <ul className="grid grid--wide" aria-label="Локації">
            {data.results.map((location) => (
              <li key={location.id} className="card card--text">
                <h2 className="card__name">{location.name}</h2>
                <dl className="card__facts">
                  <dt>Тип</dt>
                  <dd>{formatPlace(location.type)}</dd>
                  <dt>Вимір</dt>
                  <dd>{formatPlace(location.dimension)}</dd>
                  <dt>Мешканців</dt>
                  <dd>{Array.isArray(location.residents) ? location.residents.length : 0}</dd>
                </dl>
              </li>
            ))}
          </ul>
          <Pagination
            page={page}
            totalPages={data.info.pages}
            onPageChange={(nextPage) => setSearchParams(toListParams({ page: nextPage }))}
          />
        </>
      )}
    </>
  );
}
