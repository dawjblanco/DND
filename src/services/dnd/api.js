export const DND_API_BASE = 'https://www.dnd5eapi.co/api/2014'

export class DndApiError extends Error {
  constructor(message, code, status = null) {
    super(message)
    this.name = 'DndApiError'
    this.code = code
    this.status = status
  }
}

export async function fetchDndApi(path) {
  if (typeof path !== 'string' || !path.startsWith('/') || path.startsWith('//')) {
    throw new DndApiError('La ruta solicitada a D&D API no es válida.', 'invalid_path')
  }

  let response
  try {
    response = await fetch(`${DND_API_BASE}${path}`)
  } catch {
    throw new DndApiError('No se pudo conectar con D&D API.', 'network_error')
  }

  if (!response.ok) {
    if (response.status === 404) {
      throw new DndApiError('El recurso solicitado no está disponible.', 'not_found', 404)
    }

    throw new DndApiError('No se pudo completar la consulta a D&D API.', 'http_error', response.status)
  }

  try {
    return await response.json()
  } catch {
    throw new DndApiError('D&D API devolvió una respuesta no válida.', 'invalid_response')
  }
}
