import { Link, useNavigate, useParams } from 'react-router-dom'
import CharacterDeleteButton from '../../components/characters/CharacterDeleteButton.jsx'
import useDemoCharacters from '../../context/useDemoCharacters.js'

const abilityScores = [
  { key: 'strength', name: 'Fuerza', abbreviation: 'FUE' },
  { key: 'dexterity', name: 'Destreza', abbreviation: 'DES' },
  { key: 'constitution', name: 'Constitución', abbreviation: 'CON' },
  { key: 'intelligence', name: 'Inteligencia', abbreviation: 'INT' },
  { key: 'wisdom', name: 'Sabiduría', abbreviation: 'SAB' },
  { key: 'charisma', name: 'Carisma', abbreviation: 'CAR' },
]

function CharacterRecordPage() {
  const { characterId } = useParams()
  const navigate = useNavigate()
  const { characters, deleteCharacter } = useDemoCharacters()
  const character = characters.find((item) => item.id === characterId)

  if (!character) {
    return (
      <div className="character-page">
        <div className="character-table">
          <main className="character-content character-record-content">
            <section className="character-panel" role="alert">
              <p className="character-demo-label">Modo DEMO</p>
              <h1>No encontramos ese personaje</h1>
              <p>Puede que ya se haya eliminado o que no pertenezca a esta sesión demo.</p>
              <Link className="dashboard-button dashboard-button-primary" to="/dashboard">
                Volver a mis personajes
              </Link>
            </section>
          </main>
        </div>
      </div>
    )
  }

  const raceDescription = [character.subraceName, character.raceName].filter(Boolean).join(' · ')
  const classDescription = [character.subclassName, character.className].filter(Boolean).join(' · ')

  function handleDelete() {
    deleteCharacter(character.id)
    navigate('/dashboard')
  }

  return (
    <div className="character-page">
      <a className="character-skip-link" href="#character-content">
        Saltar al contenido
      </a>
      <div className="character-table">
        <div className="character-parchment">
          <header className="character-header">
            <Link className="character-brand" to="/" aria-label="DND, volver al inicio">
              <span className="character-brand-mark" aria-hidden="true">D</span>
              <span>DND</span>
            </Link>
            <nav aria-label="Navegación principal" className="character-record-nav">
              <Link to="/dashboard">Mis personajes</Link>
              <Link to="/personajes/crear">Crear personaje demo</Link>
            </nav>
          </header>

          <main className="character-content character-record-content" id="character-content" tabIndex="-1">
            <p className="character-demo-notice" role="note">
              <strong>Ficha DEMO:</strong> estos datos solo viven en la memoria de esta sesión y se
              perderán al recargar la página.
            </p>
            <section className="character-panel character-record-heading" aria-labelledby="record-title">
              <div>
                <p className="character-demo-label">Ficha de personaje · DEMO</p>
                <h1 id="record-title">{character.name}</h1>
                <p className="character-meta">{raceDescription} · {classDescription}</p>
              </div>
              <div className="character-level-seal" aria-label={`Nivel ${character.level}`}>
                <strong>{character.level}</strong>
                <span>Nivel</span>
              </div>
              <div className="character-record-actions">
                <Link
                  className="dashboard-button dashboard-button-secondary"
                  to={`/personajes/${character.id}/editar`}
                >
                  Editar
                </Link>
                <CharacterDeleteButton
                  characterName={character.name}
                  onConfirm={handleDelete}
                />
              </div>
            </section>

            {character.description && (
              <section className="character-panel character-record-description">
                <h2>Descripción</h2>
                <p>{character.description}</p>
              </section>
            )}

            <section className="character-panel" aria-labelledby="record-attributes-title">
              <h2 id="record-attributes-title">Atributos principales</h2>
              <dl className="character-stats">
                {abilityScores.map(({ key, name, abbreviation }) => (
                  <div className="character-stat" key={key}>
                    <dt>{name} <span>({abbreviation})</span></dt>
                    <dd>{character.attributes?.[key] ?? '—'}</dd>
                  </div>
                ))}
              </dl>
            </section>
            <Link className="dashboard-button dashboard-button-secondary" to="/dashboard">
              Volver a mis personajes
            </Link>
          </main>
        </div>
      </div>
    </div>
  )
}

export default CharacterRecordPage
