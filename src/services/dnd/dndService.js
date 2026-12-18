import { DndApiError, fetchDndApi } from './api.js'

const resourceTypes = [
  'classes',
  'races',
  'ability-scores',
  'skills',
  'equipment',
  'spells',
]

function assertResource(resource) {
  if (!resourceTypes.includes(resource)) {
    throw new DndApiError('El tipo de recurso solicitado no es válido.', 'invalid_resource')
  }
}

function normalizeResource(resource, resourceType, { detail = false } = {}) {
  if (!resource || typeof resource !== 'object' || Array.isArray(resource)) {
    throw new DndApiError('D&D API devolvió datos no válidos.', 'invalid_response')
  }

  const { index, name, url } = resource
  if (typeof index !== 'string' || !index || typeof name !== 'string' || !name) {
    throw new DndApiError('D&D API devolvió datos no válidos.', 'invalid_response')
  }

  const normalizedUrl =
    typeof url === 'string' && url
      ? url
      : `/api/2014/${resourceType}/${encodeURIComponent(index)}`

  return detail
    ? { ...resource, index, name, url: normalizedUrl }
    : { index, name, url: normalizedUrl }
}

async function listResources(resourceType) {
  assertResource(resourceType)
  const response = await fetchDndApi(`/${resourceType}`)

  if (!response || !Array.isArray(response.results)) {
    throw new DndApiError('D&D API devolvió un listado no válido.', 'invalid_response')
  }

  return response.results.map((resource) => normalizeResource(resource, resourceType))
}

async function getResourceByIndex(resourceType, index) {
  assertResource(resourceType)
  if (typeof index !== 'string' || !index.trim()) {
    throw new DndApiError('El identificador del recurso no es válido.', 'invalid_index')
  }

  const response = await fetchDndApi(
    `/${resourceType}/${encodeURIComponent(index.trim())}`,
  )

  return normalizeResource(response, resourceType, { detail: true })
}

export const listClasses = () => listResources('classes')
export const getClassByIndex = (index) => getResourceByIndex('classes', index)

export const listRaces = () => listResources('races')
export const getRaceByIndex = (index) => getResourceByIndex('races', index)

export const listAbilityScores = () => listResources('ability-scores')
export const getAbilityScoreByIndex = (index) =>
  getResourceByIndex('ability-scores', index)

export const listSkills = () => listResources('skills')
export const getSkillByIndex = (index) => getResourceByIndex('skills', index)

export const listEquipment = () => listResources('equipment')
export const getEquipmentByIndex = (index) => getResourceByIndex('equipment', index)

export const listSpells = () => listResources('spells')
export const getSpellByIndex = (index) => getResourceByIndex('spells', index)
