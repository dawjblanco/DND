import { useMemo, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import useDemoCharacters from '../../context/useDemoCharacters.js'

const abilityScores = [
  { key: 'strength', name: 'Fuerza', abbreviation: 'FUE', hint: 'Potencia física' },
  { key: 'dexterity', name: 'Destreza', abbreviation: 'DES', hint: 'Agilidad y reflejos' },
  { key: 'constitution', name: 'Constitución', abbreviation: 'CON', hint: 'Resistencia y vigor' },
  { key: 'intelligence', name: 'Inteligencia', abbreviation: 'INT', hint: 'Memoria y razonamiento' },
  { key: 'wisdom', name: 'Sabiduría', abbreviation: 'SAB', hint: 'Percepción e intuición' },
  { key: 'charisma', name: 'Carisma', abbreviation: 'CAR', hint: 'Presencia y liderazgo' },
]

const initialScores = {
  strength: 10,
  dexterity: 16,
  constitution: 13,
  intelligence: 12,
  wisdom: 15,
  charisma: 11,
}

const races = [
  {
    index: 'dragonborn',
    name: 'Dracónido',
    size_description: 'Mediano',
    speed: 30,
    subraces: [],
    traits: [],
  },
  { index: 'dwarf', name: 'Enano', size_description: 'Mediano', speed: 25, subraces: [], traits: [] },
  { index: 'elf', name: 'Elfo', size_description: 'Mediano', speed: 30, subraces: [], traits: [] },
  { index: 'halfling', name: 'Mediano', size_description: 'Pequeño', speed: 25, subraces: [], traits: [] },
  { index: 'human', name: 'Humano', size_description: 'Mediano', speed: 30, subraces: [], traits: [] },
  { index: 'tiefling', name: 'Tiefling', size_description: 'Mediano', speed: 30, subraces: [], traits: [] },
]

const classes = [
  { index: 'bard', name: 'Barda', hit_die: 8, subclasses: [], saving_throws: [] },
  { index: 'cleric', name: 'Clériga', hit_die: 8, subclasses: [], saving_throws: [] },
  { index: 'fighter', name: 'Guerrera', hit_die: 10, subclasses: [], saving_throws: [] },
  { index: 'ranger', name: 'Explorador', hit_die: 10, subclasses: [], saving_throws: [] },
  { index: 'rogue', name: 'Pícara', hit_die: 8, subclasses: [], saving_throws: [] },
  { index: 'wizard', name: 'Maga', hit_die: 6, subclasses: [], saving_throws: [] },
]

function formatModifier(score) {
  const modifier = getAbilityModifier(score)
  if (modifier === null) return '—'
  return modifier >= 0 ? `+${modifier}` : String(modifier)
}

function getAbilityModifier(score) {
  if (score === '' || score === null || score === undefined) return null
  const numericScore = Number(score)
  return Number.isFinite(numericScore) ? Math.floor((numericScore - 10) / 2) : null
}

function formatSignedValue(value) {
  return value >= 0 ? `+${value}` : String(value)
}

function getResourceName(index, resources) {
  return resources.find((resource) => resource.index === index)?.name ?? ''
}

function ResourceChoices({ title, name, resources, selectedIndex, onSelect }) {
  if (resources.length === 0) {
    return <p className="creator-helper">No hay opciones disponibles por el momento.</p>
  }

  return (
    <fieldset className="creator-choice-grid" aria-label={`Opciones de ${title.toLowerCase()}`}>
      <legend className="visually-hidden">{title}</legend>
      {resources.map((resource) => (
        <div className="creator-choice" key={resource.index}>
          <input
            checked={selectedIndex === resource.index}
            id={`${name}-${resource.index}`}
            name={name}
            onChange={() => onSelect(resource.index)}
            type="radio"
            value={resource.index}
          />
          <label htmlFor={`${name}-${resource.index}`}>
            <span className="creator-choice-icon" aria-hidden="true">
              {name === 'race' ? '✦' : '⚔'}
            </span>
            <span className="creator-choice-name">{resource.name}</span>
          </label>
        </div>
      ))}
    </fieldset>
  )
}

function DetailCard({ type, detail }) {
  const isRace = type === 'race'
  const title = isRace ? 'Detalle de la raza seleccionada' : 'Detalle de la clase seleccionada'

  if (!detail) return null

  const secondaryText = isRace
    ? [detail.size_description, detail.speed ? `Velocidad: ${detail.speed} pies` : '']
        .filter(Boolean)
        .join(' · ')
    : detail.hit_die
      ? `Dado de golpe: d${detail.hit_die}`
      : ''
  const features = isRace ? detail.traits : detail.saving_throws
  const featureNames = Array.isArray(features)
    ? features.map((feature) => feature.name).filter(Boolean).slice(0, 3)
    : []

  return (
    <article className="creator-selected-detail" aria-label={title}>
      <div>
        <h3>{detail.name}</h3>
        {secondaryText && <p>{secondaryText}</p>}
        {featureNames.length > 0 && (
          <p>
            {isRace ? 'Rasgos' : 'Salvaciones'}: {featureNames.join(', ')}
          </p>
        )}
      </div>
      {secondaryText && <span className="creator-detail-tag">{isRace ? 'Raza' : 'Clase'}</span>}
    </article>
  )
}

function AttributeControl({ attribute, score, onChange }) {
  const numericScore = Number(score)

  return (
    <div className="creator-attribute">
      <div className="creator-attribute-top">
        <label className="creator-attribute-name" htmlFor={`score-${attribute.key}`}>
          {attribute.name}
        </label>
        <span className="creator-modifier" aria-label={`Modificador ${formatModifier(score)}`}>
          {formatModifier(score)}
        </span>
      </div>
      <div className="creator-score-controls">
        <button
          aria-label={`Reducir ${attribute.name}`}
          disabled={Number.isFinite(numericScore) && numericScore <= 3}
          onClick={() => onChange(Number.isFinite(numericScore) ? Math.max(3, numericScore - 1) : 10)}
          type="button"
        >
          −
        </button>
        <input
          aria-label={`Puntuación de ${attribute.name}`}
          id={`score-${attribute.key}`}
          max="20"
          min="3"
          onBlur={() => {
            const parsedScore = Number(score)
            onChange(
              Number.isFinite(parsedScore)
                ? Math.min(20, Math.max(3, Math.round(parsedScore)))
                : 10,
            )
          }}
          onChange={(event) => {
            const value = event.target.value
            onChange(value === '' ? '' : Number(value))
          }}
          step="1"
          type="number"
          value={score}
        />
        <button
          aria-label={`Aumentar ${attribute.name}`}
          disabled={Number.isFinite(numericScore) && numericScore >= 20}
          onClick={() => onChange(Number.isFinite(numericScore) ? Math.min(20, numericScore + 1) : 10)}
          type="button"
        >
          +
        </button>
      </div>
      <p className="creator-attribute-hint">{attribute.hint}</p>
    </div>
  )
}

function DerivedStat({ label, value, missingText }) {
  const isMissing = value === null

  return (
    <div className="creator-derived-stat">
      <dt>{label}</dt>
      <dd className={isMissing ? 'creator-derived-stat-missing' : undefined}>
        {isMissing ? missingText : value}
      </dd>
    </div>
  )
}

function CharacterCreatePage() {
  const { characterId } = useParams()
  const navigate = useNavigate()
  const { characters, createCharacter, updateCharacter } = useDemoCharacters()
  const character = characters.find((item) => item.id === characterId)
  const [name, setName] = useState(() => character?.name ?? '')
  const [description, setDescription] = useState(() => character?.description ?? '')
  const [level, setLevel] = useState(() => character?.level ?? 1)
  const [selectedRace, setSelectedRace] = useState(() => character?.raceIndex ?? '')
  const [selectedClass, setSelectedClass] = useState(() => character?.classIndex ?? '')
  const [selectedSubrace, setSelectedSubrace] = useState(() => character?.subraceIndex ?? '')
  const [selectedSubclass, setSelectedSubclass] = useState(() => character?.subclassIndex ?? '')
  const [scores, setScores] = useState(() => character?.attributes ?? initialScores)
  const [feedback, setFeedback] = useState('')

  const raceSubraces = useMemo(
    () => races.find((race) => race.index === selectedRace)?.subraces ?? [],
    [selectedRace],
  )
  const classSubclasses = useMemo(
    () => classes.find((classOption) => classOption.index === selectedClass)?.subclasses ?? [],
    [selectedClass],
  )
  const raceDetail = races.find((race) => race.index === selectedRace) ?? null
  const classDetail = classes.find((classOption) => classOption.index === selectedClass) ?? null
  const dexterityModifier = getAbilityModifier(scores.dexterity)
  const wisdomModifier = getAbilityModifier(scores.wisdom)
  const constitutionModifier = getAbilityModifier(scores.constitution)
  const hitDie = Number(classDetail?.hit_die)
  const hasHitDie = Number.isFinite(hitDie) && hitDie > 0
  const initialHp =
    hasHitDie && constitutionModifier !== null ? `${hitDie + constitutionModifier} PG` : null
  const initialHpMissingText = !selectedClass
    ? 'Selecciona una clase'
    : !classDetail
      ? 'Elige una clase de demo'
      : !hasHitDie
        ? 'Dado de golpe no disponible'
        : 'Completa Constitución'

  function updateScore(key, value) {
    setScores((currentScores) => ({ ...currentScores, [key]: value }))
    setFeedback('')
  }

  function handleRaceChange(index) {
    setSelectedRace(index)
    setSelectedSubrace('')
    setFeedback('')
  }

  function handleClassChange(index) {
    setSelectedClass(index)
    setSelectedSubclass('')
    setFeedback('')
  }

  function handleSubmit(event) {
    event.preventDefault()

    const incompleteItems = []
    if (!name.trim()) incompleteItems.push('el nombre')
    if (!selectedRace) incompleteItems.push('una raza')
    if (!selectedClass) incompleteItems.push('una clase')
    if (!Number.isInteger(Number(level)) || Number(level) < 1 || Number(level) > 20) {
      incompleteItems.push('un nivel entero entre 1 y 20')
    }

    const hasInvalidScores = abilityScores.some(({ key }) => {
      const score = scores[key]
      return score === '' || !Number.isInteger(Number(score)) || Number(score) < 3 || Number(score) > 20
    })
    if (hasInvalidScores) {
      incompleteItems.push('todos los atributos con puntuaciones enteras entre 3 y 20')
    }

    if (incompleteItems.length > 0) {
      setFeedback(`Antes de continuar, completa ${incompleteItems.join(', ')}.`)
      return
    }

    const raceName = getResourceName(selectedRace, races)
    const className = getResourceName(selectedClass, classes)
    const data = {
      name: name.trim(),
      description: description.trim(),
      level: Number(level),
      raceIndex: selectedRace,
      raceName,
      subraceIndex: selectedSubrace,
      subraceName: getResourceName(selectedSubrace, raceSubraces),
      classIndex: selectedClass,
      className,
      subclassIndex: selectedSubclass,
      subclassName: getResourceName(selectedSubclass, classSubclasses),
      attributes: Object.fromEntries(
        abilityScores.map(({ key }) => [key, Number(scores[key])]),
      ),
    }

    if (characterId) {
      updateCharacter(characterId, data)
      navigate(`/personajes/${characterId}`)
      return
    }

    const newCharacterId = createCharacter(data)
    navigate(`/personajes/${newCharacterId}`)
  }

  if (characterId && !character) {
    return (
      <div className="creator-page">
        <div className="creator-table">
          <div className="creator-parchment">
            <main className="creator-content" id="creator-content">
              <section className="creator-state creator-error-panel" role="alert">
                <h1>No encontramos ese personaje demo</h1>
                <p>Puede que ya se haya eliminado o que no pertenezca a esta sesión demo.</p>
                <Link className="creator-button creator-button-secondary" to="/dashboard">
                  Volver a mis personajes
                </Link>
              </section>
            </main>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="creator-page">
      <a className="creator-skip-link" href="#creator-content">
        Saltar al contenido
      </a>
      <div className="creator-table">
        <div className="creator-parchment">
          <header className="creator-header">
            <Link className="creator-brand" to="/" aria-label="DND, volver al inicio">
              <span className="creator-brand-mark" aria-hidden="true">D</span>
              <span>DND</span>
            </Link>
            <nav aria-label="Navegación principal" className="creator-nav">
              <Link to="/">Inicio</Link>
              <Link to="/dashboard">Mis personajes</Link>
              <Link aria-current="page" to="/personajes/crear">
                {characterId ? 'Editar personaje demo' : 'Crear personaje demo'}
              </Link>
            </nav>
          </header>

          <main className="creator-content" id="creator-content" tabIndex="-1">
            <section className="creator-intro" aria-labelledby="creator-title">
              <div>
                <p className="creator-eyebrow">
                  Modo DEMO · {characterId ? 'Editar ficha' : 'Nueva ficha'}
                </p>
                <h1 id="creator-title">{characterId ? 'Edita a tu héroe' : 'Forja a tu héroe'}</h1>
                <p>Reúne sus rasgos, elige su camino y prepara el primer capítulo.</p>
              </div>
              <div className="creator-step-indicator" aria-label="Paso 1 de 3: concepto">
                <span className="creator-current-step" aria-hidden="true">1</span>
                <span aria-hidden="true">2</span>
                <span aria-hidden="true">3</span>
                <span>Concepto · 1 de 3</span>
              </div>
            </section>

            <div className="creator-workspace">
              <form
                className="creator-form"
                aria-label={characterId ? 'Editar personaje demo' : 'Crear personaje demo'}
                noValidate
                onSubmit={handleSubmit}
              >
                <p className="creator-demo-notice" role="note">
                  <strong>Modo DEMO:</strong> estos cambios solo se mantienen en React en memoria.
                  No se usa Firebase, almacenamiento local ni servicios externos; al recargar la
                  página se reinicia la demo.
                </p>
                <section className="creator-section" aria-labelledby="identity-title">
                  <div className="creator-section-heading">
                    <h2 id="identity-title">Identidad del aventurero</h2>
                    <p className="creator-section-note"><span className="creator-required">*</span> Campo obligatorio</p>
                  </div>
                  <div className="creator-field-grid">
                    <div className="creator-field creator-field-full">
                      <label htmlFor="character-name">Nombre del personaje <span className="creator-required">*</span></label>
                      <input
                        autoComplete="off"
                        id="character-name"
                        maxLength="80"
                        onChange={(event) => {
                          setName(event.target.value)
                          setFeedback('')
                        }}
                        placeholder="Ej.: Liora Hojaclara"
                        type="text"
                        value={name}
                      />
                    </div>
                    <div className="creator-field creator-field-full">
                      <label htmlFor="description">Descripción breve</label>
                      <textarea
                        id="description"
                        maxLength="500"
                        onChange={(event) => {
                          setDescription(event.target.value)
                          setFeedback('')
                        }}
                        placeholder="¿Qué historia trae consigo?"
                        value={description}
                      />
                      <p className="creator-helper">Una frase basta para dejar apuntada su leyenda.</p>
                    </div>
                    <div className="creator-field">
                      <label htmlFor="level">Nivel</label>
                      <input
                        id="level"
                        max="20"
                        min="1"
                        step="1"
                        onChange={(event) => {
                          const nextLevel = Number(event.target.value)
                          setLevel(
                            event.target.value === ''
                              ? ''
                              : Math.min(20, Math.max(1, Math.round(nextLevel))),
                          )
                        }}
                        onBlur={() => setLevel((currentLevel) => (currentLevel === '' ? 1 : currentLevel))}
                        type="number"
                        value={level}
                      />
                    </div>
                    <div className="creator-field">
                      <label htmlFor="subrace">Subraza</label>
                      <select
                        disabled={!selectedRace || raceSubraces.length === 0}
                        id="subrace"
                        onChange={(event) => setSelectedSubrace(event.target.value)}
                        value={selectedSubrace}
                      >
                        <option value="">
                          {selectedRace ? 'Sin subraza / por decidir' : 'Elige una raza primero'}
                        </option>
                        {raceSubraces.map((subrace) => (
                          <option key={subrace.index} value={subrace.index}>{subrace.name}</option>
                        ))}
                      </select>
                    </div>
                    <div className="creator-field">
                      <label htmlFor="subclass">Subclase</label>
                      <select
                        disabled={!selectedClass || classSubclasses.length === 0}
                        id="subclass"
                        onChange={(event) => setSelectedSubclass(event.target.value)}
                        value={selectedSubclass}
                      >
                        <option value="">
                          {selectedClass ? 'Aún por decidir' : 'Elige una clase primero'}
                        </option>
                        {classSubclasses.map((subclass) => (
                          <option key={subclass.index} value={subclass.index}>{subclass.name}</option>
                        ))}
                      </select>
                    </div>
                    <div className="creator-field">
                      <span className="creator-field-label">Reglas de referencia</span>
                      <p className="creator-helper creator-rules-note">D&amp;D 5.ª edición · 2014</p>
                    </div>
                  </div>
                </section>

                <section className="creator-section" aria-labelledby="race-title">
                  <div className="creator-section-heading">
                    <h2 id="race-title">Elige una raza</h2>
                    <p className="creator-section-note">
                      {selectedRace ? `Seleccionada: ${getResourceName(selectedRace, races)}` : 'Selecciona una opción'}
                    </p>
                  </div>
                  <ResourceChoices
                    name="race"
                    onSelect={handleRaceChange}
                    resources={races}
                    selectedIndex={selectedRace}
                    title="Raza"
                  />
                  <DetailCard
                    detail={raceDetail}
                    type="race"
                  />
                </section>

                <section className="creator-section" aria-labelledby="class-title">
                  <div className="creator-section-heading">
                    <h2 id="class-title">Escoge su clase</h2>
                    <p className="creator-section-note">
                      {selectedClass ? `Seleccionada: ${getResourceName(selectedClass, classes)}` : 'Selecciona una opción'}
                    </p>
                  </div>
                  <ResourceChoices
                    name="class"
                    onSelect={handleClassChange}
                    resources={classes}
                    selectedIndex={selectedClass}
                    title="Clase"
                  />
                  <DetailCard
                    detail={classDetail}
                    type="class"
                  />
                </section>

                <section className="creator-section" aria-labelledby="attributes-title">
                  <div className="creator-section-heading">
                    <h2 id="attributes-title">Atributos principales</h2>
                    <p className="creator-section-note">Puntuaciones ajustables · 3–20</p>
                  </div>
                  <div className="creator-attributes-grid">
                    {abilityScores.map((attribute) => (
                      <AttributeControl
                        attribute={attribute}
                        key={attribute.key}
                        onChange={(value) => updateScore(attribute.key, value)}
                        score={scores[attribute.key]}
                      />
                    ))}
                  </div>
                </section>

                <div className="creator-form-actions">
                  <Link className="creator-button creator-button-secondary" to="/dashboard">
                    Volver al panel
                  </Link>
                  <button className="creator-button creator-button-primary" type="submit">
                    {characterId ? 'Guardar cambios demo' : 'Crear personaje demo'}
                    <span aria-hidden="true"> →</span>
                  </button>
                </div>
                {feedback && <p className="creator-feedback" role="status">{feedback}</p>}
              </form>

              <aside className="creator-aside" aria-label="Vista previa del personaje">
                <section className="creator-summary-card" aria-labelledby="summary-title">
                  <h2 id="summary-title">Tu personaje</h2>
                  <div className="creator-portrait-placeholder" aria-hidden="true">
                    {name.trim().charAt(0).toUpperCase() || '✦'}
                  </div>
                  <p className="creator-eyebrow">Vista previa</p>
                  <h3 className="creator-summary-name">{name.trim() || 'Tu aventurero'}</h3>
                  <p className="creator-summary-meta">
                    {[selectedSubrace && getResourceName(selectedSubrace, raceSubraces), getResourceName(selectedRace, races), getResourceName(selectedSubclass, classSubclasses), getResourceName(selectedClass, classes)]
                      .filter(Boolean)
                      .join(' · ') || 'Elige raza y clase'}
                  </p>
                  <div className="creator-summary-level">
                    <span>Nivel</span>
                    <strong>{level || '—'}</strong>
                  </div>
                  <dl className="creator-summary-stats">
                    {abilityScores.map((attribute) => (
                      <div className="creator-summary-stat" key={attribute.key}>
                        <dt>{attribute.abbreviation}</dt>
                        <dd>{scores[attribute.key] === '' ? '—' : scores[attribute.key]}</dd>
                      </div>
                    ))}
                  </dl>
                  <dl className="creator-derived-stats" aria-label="Valores derivados">
                    <DerivedStat
                      label="Iniciativa"
                      missingText="Completa Destreza"
                      value={dexterityModifier === null ? null : formatSignedValue(dexterityModifier)}
                    />
                    <DerivedStat
                      label="Percepción pasiva"
                      missingText="Completa Sabiduría"
                      value={wisdomModifier === null ? null : 10 + wisdomModifier}
                    />
                    <DerivedStat
                      label="CA base"
                      missingText="Completa Destreza"
                      value={dexterityModifier === null ? null : 10 + dexterityModifier}
                    />
                    <DerivedStat
                      label="PG iniciales (nivel 1)"
                      missingText={initialHpMissingText}
                      value={initialHp}
                    />
                  </dl>
                  <p className="creator-summary-note">
                    La vista previa se actualiza con los datos que introduces en el formulario.
                  </p>
                </section>

                <section className="creator-state creator-api-note" aria-labelledby="catalog-state-title">
                  <h2 id="catalog-state-title">Opciones de demostración</h2>
                  <p>El catálogo está incluido en la demo y no se consulta ninguna API.</p>
                </section>
              </aside>
            </div>
          </main>

          <footer className="creator-footer">
            <p>Creador de personaje · DEMO</p>
            <p>Los datos viven solo en memoria de React y se pierden al recargar.</p>
          </footer>
        </div>
      </div>
    </div>
  )
}

export default CharacterCreatePage
