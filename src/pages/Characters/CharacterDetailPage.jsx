import { Link } from 'react-router-dom'

const attributes = [
  { name: 'Fuerza', score: 10, modifier: '+0' },
  { name: 'Destreza', score: 16, modifier: '+3' },
  { name: 'Constitución', score: 13, modifier: '+1' },
  { name: 'Inteligencia', score: 12, modifier: '+1' },
  { name: 'Sabiduría', score: 15, modifier: '+2' },
  { name: 'Carisma', score: 11, modifier: '+0' },
]

const proficiencies = [
  'Percepción',
  'Sigilo',
  'Supervivencia',
  'Investigación',
  'Armadura ligera',
  'Armas sencillas',
]

function CharacterPortrait() {
  return (
    <figure className="character-portrait-frame">
      <svg
        viewBox="0 0 320 430"
        role="img"
        aria-labelledby="portrait-title portrait-desc"
        xmlns="http://www.w3.org/2000/svg"
      >
        <title id="portrait-title">Silueta ilustrada de Liora Hojaclara</title>
        <desc id="portrait-desc">
          Exploradora ficticia de cuerpo entero, con capa verde, botas y un bastón, sobre un fondo
          de bosque.
        </desc>
        <defs>
          <linearGradient id="portrait-cloak" x1="0" x2="1" y1="0" y2="1">
            <stop offset="0" stopColor="#617052" />
            <stop offset="1" stopColor="#293b30" />
          </linearGradient>
          <linearGradient id="portrait-tunic" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="#98734a" />
            <stop offset="1" stopColor="#665033" />
          </linearGradient>
        </defs>
        <path d="M0 300 Q62 270 112 304 T220 293 T320 302 V430 H0Z" fill="#9e966d" opacity=".35" />
        <path
          d="M26 303 64 122 95 304M238 305 265 105 297 304"
          fill="none"
          stroke="#667254"
          strokeWidth="15"
          opacity=".45"
        />
        <path
          d="M51 174 Q41 117 84 81M269 174 Q276 120 242 86"
          fill="none"
          stroke="#667254"
          strokeWidth="5"
          opacity=".55"
        />
        <path d="M52 350 Q160 323 268 350" fill="none" stroke="#756a4d" strokeWidth="3" opacity=".55" />
        <ellipse cx="164" cy="394" rx="83" ry="13" fill="#51452f" opacity=".25" />
        <path
          d="M101 163 Q80 178 79 242 L102 320 130 347 168 327 199 351 231 318 241 235 Q239 179 214 159Z"
          fill="url(#portrait-cloak)"
          stroke="#293b30"
          strokeWidth="4"
        />
        <path
          d="M128 153 126 268 142 300 181 300 197 263 190 151Z"
          fill="url(#portrait-tunic)"
          stroke="#51412c"
          strokeWidth="3"
        />
        <path
          d="M129 185 104 199 92 268 108 276 134 222M192 185 215 198 228 258 211 266 188 222"
          fill="#8c7048"
          stroke="#51412c"
          strokeWidth="4"
          strokeLinejoin="round"
        />
        <path
          d="M135 286 130 354 121 385 146 389 158 320 171 320 181 386 207 384 190 349 187 286Z"
          fill="#55452f"
          stroke="#3b3023"
          strokeWidth="4"
          strokeLinejoin="round"
        />
        <path
          d="M119 378 Q132 372 149 382 L147 398 112 399Q107 389 119 378ZM181 378 Q195 371 210 380 L220 397 183 399Q176 391 181 378Z"
          fill="#3c3025"
          stroke="#2b241c"
          strokeWidth="3"
        />
        <path d="M132 167 159 177 191 166M159 177V294" fill="none" stroke="#c3a15f" strokeWidth="4" />
        <circle cx="160" cy="117" r="34" fill="#d2a77e" stroke="#59442f" strokeWidth="4" />
        <path d="M126 119 Q119 81 158 77 Q194 78 196 111 Q183 97 170 95 Q151 108 126 119Z" fill="#563c2b" />
        <path
          d="M125 110 Q108 88 126 79 Q157 60 185 78 Q201 88 192 108 Q171 94 158 95 Q145 107 125 110Z"
          fill="#695038"
          stroke="#493523"
          strokeWidth="3"
        />
        <path d="M143 124h8M169 124h8" stroke="#3e352a" strokeWidth="3" strokeLinecap="round" />
        <path
          d="M151 139 Q160 144 169 139"
          fill="none"
          stroke="#865d45"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path d="M101 174 Q76 228 100 303" fill="none" stroke="#84906a" strokeWidth="3" opacity=".7" />
        <path d="M220 206 244 350" fill="none" stroke="#745330" strokeWidth="7" strokeLinecap="round" />
        <path d="M235 344 253 347" fill="none" stroke="#c5a15e" strokeWidth="5" strokeLinecap="round" />
        <path d="M74 321 Q160 307 246 322" fill="none" stroke="#d0bc8d" strokeWidth="2" opacity=".75" />
      </svg>
    </figure>
  )
}

function CharacterDetailPage() {
  return (
    <div className="character-page">
      <a className="character-skip-link" href="#character-content">
        Saltar al contenido
      </a>
      <div className="character-table">
        <div className="character-parchment">
          <header className="character-header">
            <Link className="character-brand" to="/" aria-label="DND, volver al inicio">
              <span className="character-brand-mark" aria-hidden="true">
                D
              </span>
              <span>DND</span>
            </Link>
          </header>

          <main className="character-content" id="character-content" tabIndex="-1">
            <p className="character-demo-notice" role="note">
              <strong>Ficha de referencia DEMO:</strong> estos datos son un ejemplo estático y no
              se guardan ni persisten.
            </p>
            <div className="character-representations">
              <section className="character-compact" aria-labelledby="character-name">
                <div className="character-heading">
                  <div>
                    <p className="character-demo-label">Personaje ficticio · Demo</p>
                    <h1 id="character-name">Liora Hojaclara</h1>
                    <p className="character-meta">Mediana · Exploradora</p>
                  </div>
                  <div className="character-level-seal" aria-label="Nivel 3">
                    <strong>3</strong>
                    <span>Nivel</span>
                  </div>
                </div>

                <div className="character-sheet-grid">
                  <section className="character-panel" aria-labelledby="attributes-title">
                    <h2 id="attributes-title">Atributos principales</h2>
                    <dl className="character-stats">
                      {attributes.map(({ name, score, modifier }) => (
                        <div className="character-stat" key={name}>
                          <dt>{name}</dt>
                          <dd>{score}</dd>
                          <span className="character-modifier">{modifier}</span>
                        </div>
                      ))}
                    </dl>
                  </section>

                  <section className="character-panel" aria-labelledby="proficiencies-title">
                    <h2 id="proficiencies-title">Competencias</h2>
                    <ul className="character-proficiency-list">
                      {proficiencies.map((proficiency) => (
                        <li key={proficiency}>{proficiency}</li>
                      ))}
                    </ul>
                  </section>
                </div>
              </section>

              <section className="character-full-view" aria-label="Liora Hojaclara, cuerpo entero">
                <CharacterPortrait />
              </section>
            </div>
          </main>
        </div>
      </div>
    </div>
  )
}

export default CharacterDetailPage
