import { useCallback } from 'react';
import { useSearchParams } from 'react-router';
import { getEpisodes } from '../api/episodes.js';
import { useRequest } from '../hooks/useRequest.js';
import { parseListParams, toListParams } from '../utils/parseListParams.js';
import Pagination from './Pagination.jsx';
import RequestStatus from './RequestStatus.jsx';

export default function EpisodesPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { page } = parseListParams(searchParams);

  const load = useCallback(() => getEpisodes({ page }), [page]);
  const { loading, data, error, retry } = useRequest(load);

  return (
    <>
      <RequestStatus loading={loading} error={error} onRetry={retry} />
      {data && data.results.length === 0 && <p className="message">Нічого не знайдено</p>}
      {data && data.results.length > 0 && (
        <>
          <ul className="grid grid--wide" aria-label="Епізоди">
            {data.results.map((episode) => (
              <li key={episode.id} className="card card--text">
                <p className="episode-code">{episode.episode}</p>
                <h2 className="card__name">{episode.name}</h2>
                <dl className="card__facts">
                  <dt>Дата виходу</dt>
                  <dd>{episode.air_date}</dd>
                  <dt>Персонажів</dt>
                  <dd>{Array.isArray(episode.characters) ? episode.characters.length : 0}</dd>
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
