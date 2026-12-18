import { Link } from 'react-router-dom'
import CharacterDeleteButton from '../../components/characters/CharacterDeleteButton.jsx'
import useDemoCharacters from '../../context/useDemoCharacters.js'

function handleInternalAnchorClick(event) {
  const href = event.currentTarget.getAttribute('href')

  if (!href || !href.startsWith('#')) {
    return
  }

  event.preventDefault()

  const target = document.getElementById(href.slice(1))

  if (!target) {
    return
  }

  target.scrollIntoView({ behavior: 'smooth', block: 'start' })

  if (target.tagName === 'MAIN') {
    const alreadyFocusable = target.hasAttribute('tabindex')

    if (!alreadyFocusable) {
      target.setAttribute('tabindex', '-1')
    }

    target.focus({ preventScroll: true })

    if (!alreadyFocusable) {
      target.addEventListener('blur', () => target.removeAttribute('tabindex'), { once: true })
    }
  }
}

function DashboardPage() {
  const { characters, deleteCharacter } = useDemoCharacters()

  return (
    <>
      <a
        className="dashboard-skip-link"
        href="#dashboard-content"
        onClick={handleInternalAnchorClick}
      >
        Saltar al contenido
      </a>
      <div className="dashboard-table">
        <div className="dashboard-parchment">
          <header className="dashboard-header">
            <Link className="dashboard-brand" to="/" aria-label="DND, página de inicio">
              <span className="dashboard-brand-mark" aria-hidden="true">
                D
              </span>
              <span>DND</span>
            </Link>
            <nav className="dashboard-nav" aria-label="Navegación principal">
              <ul>
                <li>
                  <Link to="/">Inicio</Link>
                </li>
                <li>
                  <a href="#personajes" aria-current="page" onClick={handleInternalAnchorClick}>
                    Mis personajes
                  </a>
                </li>
                <li>
                  <a href="#cuenta" onClick={handleInternalAnchorClick}>
                    Mi cuenta
                  </a>
                </li>
                <li>
                  <a
                    className="dashboard-nav-action"
                    href="#personajes"
                    onClick={handleInternalAnchorClick}
                  >
                    Explorar personajes
                  </a>
                </li>
              </ul>
            </nav>
          </header>

          <main className="dashboard-content" id="dashboard-content">
            <section className="dashboard-welcome" aria-labelledby="welcome-title">
              <div className="dashboard-welcome-copy">
                <p className="dashboard-eyebrow">Tu cuaderno · La aventura continúa</p>
                <h1 id="welcome-title">Bienvenido, viajero.</h1>
                <p>Tus historias esperan sobre la mesa.</p>
              </div>
              <div className="dashboard-create-card">
                <p>¿Quién se unirá a la próxima aventura?</p>
                <Link
                  className="dashboard-button dashboard-button-primary"
                  to="/personajes/crear"
                >
                  <span className="dashboard-plus" aria-hidden="true">
                    +
                  </span>
                  Crear personaje demo
                </Link>
              </div>
            </section>

            <p className="dashboard-demo-notice" role="note">
              <strong>Modo DEMO:</strong> los cambios solo viven en la memoria de esta sesión y se
              perderán al recargar la página.
            </p>

            <section
              className="dashboard-collection"
              id="personajes"
              aria-labelledby="collection-title"
            >
              <div className="dashboard-collection-heading">
                <h2 id="collection-title">Tus personajes</h2>
                <p>{characters.length} {characters.length === 1 ? 'ficha demo' : 'fichas demo'}</p>
              </div>
              {characters.length > 0 ? (
                <div className="dashboard-character-grid">
                  {characters.map((character) => (
                    <article className="dashboard-character-card" key={character.id}>
                      <div className="dashboard-portrait" aria-hidden="true">
                        {character.name.trim().charAt(0).toUpperCase() || '✦'}
                      </div>
                      <div className="dashboard-character-copy">
                        <p className="dashboard-demo-label">Personaje ficticio · Demo</p>
                        <h3>{character.name}</h3>
                        <p className="dashboard-character-detail">
                          {character.className} · {character.raceName}
                        </p>
                        <p className="dashboard-character-level">Nivel {character.level}</p>
                        <div className="dashboard-character-actions" aria-label={`Acciones para ${character.name}`}>
                          <Link
                            className="dashboard-button dashboard-button-primary"
                            to={`/personajes/${character.id}`}
                          >
                            Ver ficha
                          </Link>
                          <Link
                            className="dashboard-button dashboard-button-secondary"
                            to={`/personajes/${character.id}/editar`}
                          >
                            Editar
                          </Link>
                          <CharacterDeleteButton
                            characterName={character.name}
                            onConfirm={() => deleteCharacter(character.id)}
                          />
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              ) : (
                <div className="dashboard-empty-state">
                  <p>Aún no hay personajes en esta sesión demo.</p>
                  <Link className="dashboard-button dashboard-button-primary" to="/personajes/crear">
                    Crear personaje demo
                  </Link>
                </div>
              )}
            </section>
          </main>

          <footer className="dashboard-footer" id="cuenta">
            <p>Panel principal · DEMO</p>
            <p>Los datos de demostración solo se conservan en memoria mientras esta página está abierta.</p>
          </footer>
        </div>
      </div>
    </>
  )
}

export default DashboardPage
