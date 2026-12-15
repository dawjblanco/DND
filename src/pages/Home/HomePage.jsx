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

function HomePage() {
  return (
    <>
      <a className="home-skip-link" href="#home-content" onClick={handleInternalAnchorClick}>
        Saltar al contenido
      </a>
      <div className="home-table" id="inicio">
        <div className="home-parchment">
          <header className="home-header">
            <a
              className="home-brand"
              href="#inicio"
              aria-label="DND, inicio"
              onClick={handleInternalAnchorClick}
            >
              <span className="home-brand-mark" aria-hidden="true">
                D
              </span>
              <span>DND</span>
            </a>
            <nav className="home-nav" aria-label="Navegación principal">
              <ul>
                <li>
                  <a href="#inicio" aria-current="page" onClick={handleInternalAnchorClick}>
                    Inicio
                  </a>
                </li>
                <li>
                  <a
                    className="home-nav-access"
                    href="#mapa"
                    onClick={handleInternalAnchorClick}
                  >
                    Abrir tu cuaderno
                  </a>
                </li>
              </ul>
            </nav>
          </header>

          <main className="home-content" id="home-content">
            <section className="home-map-stage" id="mapa" aria-labelledby="home-title">
              <svg
                className="home-map-drawing"
                viewBox="0 0 1100 390"
                preserveAspectRatio="xMidYMid slice"
                aria-hidden="true"
                focusable="false"
              >
                <g fill="none" stroke="#64704e" strokeWidth="1.3" opacity=".42">
                  <path d="M470 40c60-50 150-42 206 13s112 67 167 20 116-39 180 9 92 44 131 15" />
                  <path d="M459 51c60-50 150-42 206 13s112 67 167 20 116-39 180 9 92 44 131 15" />
                  <path d="M448 62c60-50 150-42 206 13s112 67 167 20 116-39 180 9 92 44 131 15" />
                  <path d="M525 330c66-45 132-50 192-18s119 28 173-9 111-53 172-17 108 36 151 4" />
                  <path d="M520 342c66-45 132-50 192-18s119 28 173-9 111-53 172-17 108 36 151 4" />
                  <path d="M756-25c-36 60-36 112-2 151s40 78 8 121-34 91-8 168" />
                  <path d="M769-25c-36 60-36 112-2 151s40 78 8 121-34 91-8 168" />
                  <path d="M782-25c-36 60-36 112-2 151s40 78 8 121-34 91-8 168" />
                </g>
                <g fill="#42543c" opacity=".45">
                  <path d="m728 69 14-31 13 31-13-7zM768 88l17-38 15 38-15-8zM812 67l14-31 13 31-13-7zM851 95l16-35 15 35-15-7zM742 124l17-38 15 38-15-8z" />
                  <path d="m933 291 13-29 12 29-12-6zM969 309l17-38 15 38-15-8zM1011 286l14-32 13 32-13-7z" />
                </g>
                <path
                  d="M495 298c51-41 82-6 125-38s70-87 127-50 66 64 118 18 77-69 116-32 63 13 110-28"
                  fill="none"
                  stroke="#8a4935"
                  strokeWidth="4"
                  strokeLinecap="round"
                  strokeDasharray="2 10"
                />
                <path
                  d="M493 299c-7 32 7 51 37 59m337-131c32-1 48 16 53 46"
                  fill="none"
                  stroke="#8a4935"
                  strokeWidth="2"
                  opacity=".75"
                />
                <g fill="#f3e5c1" stroke="#68492a" strokeWidth="3">
                  <circle cx="495" cy="298" r="8" />
                  <circle cx="620" cy="260" r="8" />
                  <circle cx="747" cy="210" r="8" />
                  <circle cx="865" cy="228" r="8" />
                  <circle cx="991" cy="168" r="9" />
                </g>
                <g fill="#714c2c" opacity=".72">
                  <path d="M544 95c17-12 37-12 54 0-17 12-37 12-54 0zm6 0c13 8 29 8 42 0-13-8-29-8-42 0z" />
                  <path d="M886 93c17-12 37-12 54 0-17 12-37 12-54 0zm6 0c13 8 29 8 42 0-13-8-29-8-42 0z" />
                  <path d="M572 345c16-11 34-11 50 0-16 11-34 11-50 0zm6 0c12 7 26 7 38 0-12-7-26-7-38 0z" />
                </g>
              </svg>

              <div className="home-hero-copy">
                <p className="home-eyebrow">Una mesa · mil caminos</p>
                <h1 id="home-title">
                  Tu aventura,
                  <br />
                  <span>sobre la mesa.</span>
                </h1>
                <p>Reúne a tus héroes y prepara la próxima partida.</p>
                <div className="home-actions">
                  <a
                    className="home-button home-button-primary"
                    href="#mapa"
                    onClick={handleInternalAnchorClick}
                  >
                    Empezar aventura
                  </a>
                </div>
              </div>

              <div className="home-map-notes" aria-hidden="true">
                <span className="home-map-label home-label-north">Paso del Norte</span>
                <span className="home-map-label home-label-woods">Bosque Viejo</span>
                <span className="home-map-label home-label-crossing">Cruce del Cuervo</span>
                <span className="home-compass">N</span>
                <p className="home-map-caption">Cartografía de tus personajes</p>
              </div>
            </section>
          </main>
        </div>
      </div>
    </>
  )
}

export default HomePage
