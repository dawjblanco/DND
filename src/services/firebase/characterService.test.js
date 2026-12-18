import { describe, expect, it } from 'vitest'
import {
  FirebaseConfigurationError,
  getFirebaseApp,
} from './config.js'
import {
  createCharacter,
  deleteCharacter,
  getCharacterById,
  getCharacters,
  updateCharacter,
} from './characterService.js'

const crudOperations = [
  ['createCharacter', () => createCharacter({}, {})],
  ['getCharacters', () => getCharacters({})],
  ['getCharacterById', () => getCharacterById('character-id', {})],
  ['updateCharacter', () => updateCharacter('character-id', {}, {})],
  ['deleteCharacter', () => deleteCharacter('character-id', {})],
]

describe('servicio Firebase de personajes sin configuración activa', () => {
  it('mantiene Firebase desactivado aunque haya configuración de entorno', () => {
    expect(() => getFirebaseApp()).toThrow(FirebaseConfigurationError)
    expect(() => getFirebaseApp()).toThrow(
      expect.objectContaining({ code: 'configuration_error' }),
    )
  })

  it.each(crudOperations)(
    '%s rechaza con FirebaseConfigurationError sin acceder a persistencia',
    async (_operation, invoke) => {
      await expect(invoke()).rejects.toBeInstanceOf(FirebaseConfigurationError)
      await expect(invoke()).rejects.toMatchObject({
        code: 'configuration_error',
      })
    },
  )
})
