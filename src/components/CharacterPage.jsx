import { useCallback } from 'react';
import { Link, useParams } from 'react-router';
import { getCharacter } from '../api/characters.js';
import { getEpisodesByIds } from '../api/episodes.js';
import { useRequest } from '../hooks/useRequest.js';
import { formatGender } from '../utils/formatGender.js';
import { formatPlace } from '../utils/formatPlace.js';
import { formatStatus } from '../utils/formatStatus.js';
import { idFromUrl, isValidId } from '../utils/parseId.js';
import RequestStatus from './RequestStatus.jsx';

const backLink = (
  <Link className="back-link" to="/">
    ← До списку персонажів
  </Link>
);

export default function CharacterPage() {
  const { id } = useParams();
  const validId = isValidId(id);

  const load = useCallback(async () => {
    // An invalid id from the URL never reaches the API.
    if (!validId) return null;
    const character = await getCharacter(id);
    if (!character) return null;
    const episodeIds = Array.isArray(character.episode) ? character.episode.map(idFromUrl) : [];
    const episodes = await getEpisodesByIds(episodeIds);
    return { character, episodes };
  }, [id, validId]);

  const { loading, data, error, retry } = useRequest(load);

  if (!validId) {
    return (
      <section className="details">
        {backLink}
        <p className="message">Некоректний ідентифікатор персонажа</p>
      </section>
    );
  }

  if (loading || error) {
    return (
      <section className="details">
        {backLink}
        <RequestStatus loading={loading} error={error} onRetry={retry} />
      </section>
    );
  }

  if (!data) {
    return (
      <section className="details">
        {backLink}
        <p className="message">Персонажа не знайдено</p>
      </section>
    );
  }

  const { character, episodes } = data;

  return (
    <section className="details">
      {backLink}
      <article className="details__card">
        <img className="details__image" src={character.image} alt={character.name} />
        <div>
          <h2 className="details__name">{character.name}</h2>
          <dl className="details__facts">
            <dt>Статус</dt>
            <dd>{formatStatus(character.status)}</dd>
            <dt>Вид</dt>
            <dd>{character.species}</dd>
            {character.type && (
              <>
                <dt>Тип</dt>
                <dd>{character.type}</dd>
              </>
            )}
            <dt>Стать</dt>
            <dd>{formatGender(character.gender)}</dd>
            <dt>Походження</dt>
            <dd>{formatPlace(character.origin?.name)}</dd>
            <dt>Останнє відоме місце</dt>
            <dd>{formatPlace(character.location?.name)}</dd>
          </dl>
        </div>
      </article>
      <h3>Епізоди ({episodes.length})</h3>
      <ul className="episode-list" aria-label="Епізоди персонажа">
        {episodes.map((episode) => (
          <li key={episode.id}>
            <span className="episode-code">{episode.episode}</span> {episode.name}
          </li>
        ))}
      </ul>
    </section>
  );
}
