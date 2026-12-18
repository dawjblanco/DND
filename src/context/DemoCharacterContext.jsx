import { useRef, useState } from 'react'
import DemoCharacterContext from './demoCharacterContext.js'

const initialDemoCharacters = [
  {
    id: 'arden-robledal',
    name: 'Arden del Robledal',
    description: 'Explorador de los senderos que rodean el bosque antiguo.',
    level: 3,
    raceIndex: 'elf',
    raceName: 'Elfo',
    subraceIndex: '',
    subraceName: '',
    classIndex: 'ranger',
    className: 'Explorador',
    subclassIndex: '',
    subclassName: '',
    attributes: {
      strength: 12,
      dexterity: 16,
      constitution: 14,
      intelligence: 10,
      wisdom: 14,
      charisma: 10,
    },
  },
  {
    id: 'maela-bronceclaro',
    name: 'Maela Bronceclaro',
    description: 'Barda humana que reúne historias allá donde viaja.',
    level: 2,
    raceIndex: 'human',
    raceName: 'Humana',
    subraceIndex: '',
    subraceName: '',
    classIndex: 'bard',
    className: 'Barda',
    subclassIndex: '',
    subclassName: '',
    attributes: {
      strength: 8,
      dexterity: 14,
      constitution: 12,
      intelligence: 13,
      wisdom: 10,
      charisma: 16,
    },
  },
]

export function DemoCharacterProvider({ children }) {
  const [characters, setCharacters] = useState(initialDemoCharacters)
  const nextId = useRef(1)

  function createCharacter(characterData) {
    const id = `demo-personaje-${nextId.current}`
    nextId.current += 1
    setCharacters((currentCharacters) => [{ ...characterData, id }, ...currentCharacters])
    return id
  }

  function updateCharacter(id, characterData) {
    setCharacters((currentCharacters) =>
      currentCharacters.map((character) =>
        character.id === id ? { ...character, ...characterData, id } : character,
      ),
    )
  }

  function deleteCharacter(id) {
    setCharacters((currentCharacters) =>
      currentCharacters.filter((character) => character.id !== id),
    )
  }

  return (
    <DemoCharacterContext.Provider
      value={{ characters, createCharacter, updateCharacter, deleteCharacter }}
    >
      {children}
    </DemoCharacterContext.Provider>
  )
}
