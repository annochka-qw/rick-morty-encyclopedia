import CharacterCard from './CharacterCard.jsx';

export default function CharacterList({ characters }) {
  if (characters.length === 0) {
    return <p className="message">Нічого не знайдено</p>;
  }

  return (
    <ul className="grid" aria-label="Персонажі">
      {characters.map((character) => (
        <CharacterCard key={character.id} character={character} />
      ))}
    </ul>
  );
}
