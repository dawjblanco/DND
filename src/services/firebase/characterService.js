import { getFirebaseApp } from './config.js'

function persistenceNotConfigured() {
  // Keep the public CRUD contract ready without activating Firebase or importing
  // an SDK that is not installed yet.
  getFirebaseApp()
}

export async function createCharacter(_characterData, _authenticatedUser) {
  void _characterData
  void _authenticatedUser
  persistenceNotConfigured()
}

export async function getCharacters(_authenticatedUser) {
  void _authenticatedUser
  persistenceNotConfigured()
}

export async function getCharacterById(_characterId, _authenticatedUser) {
  void _characterId
  void _authenticatedUser
  persistenceNotConfigured()
}

export async function updateCharacter(
  _characterId,
  _updates,
  _authenticatedUser,
) {
  void _characterId
  void _updates
  void _authenticatedUser
  persistenceNotConfigured()
}

export async function deleteCharacter(_characterId, _authenticatedUser) {
  void _characterId
  void _authenticatedUser
  persistenceNotConfigured()
}
