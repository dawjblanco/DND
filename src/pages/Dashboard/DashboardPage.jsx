import { Link } from 'react-router-dom'

const demoCharacters = [
  {
    name: 'Arden del Robledal',
    detail: 'Explorador · Elfo',
    level: 3,
    initial: 'A',
  },
  {
    name: 'Maela Bronceclaro',
    detail: 'Barda · Humana',
    level: 2,
    initial: 'M',
  },
]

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
                <a
                  className="dashboard-button dashboard-button-primary"
                  href="#personajes"
                  onClick={handleInternalAnchorClick}
                >
                  <span className="dashboard-plus" aria-hidden="true">
                    +
                  </span>
                  Ver personajes de demo
                </a>
              </div>
            </section>

            <section
              className="dashboard-collection"
              id="personajes"
              aria-labelledby="collection-title"
            >
              <div className="dashboard-collection-heading">
                <h2 id="collection-title">Tus personajes</h2>
                <p>2 fichas de demostración</p>
              </div>
              <div className="dashboard-character-grid">
                {demoCharacters.map((character) => (
                  <article className="dashboard-character-card" key={character.name}>
                    <div className="dashboard-portrait" aria-hidden="true">
                      {character.initial}
                    </div>
                    <div>
                      <p className="dashboard-demo-label">Personaje ficticio · Demo</p>
                      <h3>{character.name}</h3>
                      <p className="dashboard-character-detail">{character.detail}</p>
                      <p className="dashboard-character-level">Nivel {character.level}</p>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          </main>

          <footer className="dashboard-footer" id="cuenta">
            <p>Panel principal · Propuesta visual</p>
            <p>Los personajes mostrados son datos ficticios de demostración.</p>
          </footer>
        </div>
      </div>
    </>
  )
}

export default DashboardPage
