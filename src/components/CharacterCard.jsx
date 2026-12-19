import { Link } from 'react-router';
import { formatPlace } from '../utils/formatPlace.js';
import { formatStatus } from '../utils/formatStatus.js';

export default function CharacterCard({ character }) {
  const { id, name, image, status, species, origin, location } = character;
  const statusKey = String(status).toLowerCase();

  return (
    <li className="card">
      <img className="card__image" src={image} alt={name} loading="lazy" />
      <div className="card__body">
        <h2 className="card__name">
          <Link to={`/character/${id}`}>{name}</Link>
        </h2>
        <p className="card__status">
          <span className={`status-dot status-dot--${statusKey}`} aria-hidden="true" />
          {formatStatus(status)} · {species}
        </p>
        <dl className="card__facts">
          <dt>Походження</dt>
          <dd>{formatPlace(origin?.name)}</dd>
          <dt>Останнє відоме місце</dt>
          <dd>{formatPlace(location?.name)}</dd>
        </dl>
      </div>
    </li>
  );
}
