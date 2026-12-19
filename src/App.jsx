import { NavLink, Route, Routes } from 'react-router';
import CharacterPage from './components/CharacterPage.jsx';
import CharactersPage from './components/CharactersPage.jsx';
import EpisodesPage from './components/EpisodesPage.jsx';
import LocationsPage from './components/LocationsPage.jsx';

export default function App() {
  return (
    <div className="app">
      <header className="header">
        <h1>Енциклопедія персонажів</h1>
        <p>Rick and Morty</p>
        <nav className="nav" aria-label="Розділи">
          <NavLink to="/" end>
            Персонажі
          </NavLink>
          <NavLink to="/locations">Локації</NavLink>
          <NavLink to="/episodes">Епізоди</NavLink>
        </nav>
      </header>
      <main>
        <Routes>
          <Route path="/" element={<CharactersPage />} />
          <Route path="/character/:id" element={<CharacterPage />} />
          <Route path="/locations" element={<LocationsPage />} />
          <Route path="/episodes" element={<EpisodesPage />} />
          <Route path="*" element={<p className="message">Сторінку не знайдено</p>} />
        </Routes>
      </main>
    </div>
  );
}
