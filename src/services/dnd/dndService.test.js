import { afterEach, describe, expect, it, vi } from 'vitest'
import { DndApiError } from './api.js'
import {
  getAbilityScoreByIndex,
  getClassByIndex,
  getEquipmentByIndex,
  getRaceByIndex,
  getSkillByIndex,
  getSpellByIndex,
  listAbilityScores,
  listClasses,
  listEquipment,
  listRaces,
  listSkills,
  listSpells,
} from './dndService.js'

afterEach(() => {
  vi.unstubAllGlobals()
})

const resources = [
  ['classes', listClasses, getClassByIndex],
  ['races', listRaces, getRaceByIndex],
  ['ability-scores', listAbilityScores, getAbilityScoreByIndex],
  ['skills', listSkills, getSkillByIndex],
  ['equipment', listEquipment, getEquipmentByIndex],
  ['spells', listSpells, getSpellByIndex],
]

describe('servicio de D&D API', () => {
  it.each(resources)('lista y obtiene detalles de %s', async (resource, list, getByIndex) => {
    const fetchMock = vi.fn()
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({
          count: 1,
          results: [{ index: 'example-item', name: 'Example item', url: `/api/2014/${resource}/example-item` }],
        }),
      })
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({
          index: 'example-item',
          name: 'Example item',
          url: `/api/2014/${resource}/example-item`,
          desc: ['Additional details'],
        }),
      })
    vi.stubGlobal('fetch', fetchMock)

    await expect(list()).resolves.toEqual([
      {
        index: 'example-item',
        name: 'Example item',
        url: `/api/2014/${resource}/example-item`,
      },
    ])
    await expect(getByIndex('example-item')).resolves.toMatchObject({
      index: 'example-item',
      name: 'Example item',
      desc: ['Additional details'],
    })
    expect(fetchMock).toHaveBeenNthCalledWith(
      1,
      `https://www.dnd5eapi.co/api/2014/${resource}`,
    )
    expect(fetchMock).toHaveBeenNthCalledWith(
      2,
      `https://www.dnd5eapi.co/api/2014/${resource}/example-item`,
    )
  })

  it('distingue un recurso inexistente de otros errores HTTP', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn()
        .mockResolvedValueOnce({ ok: false, status: 404 })
        .mockResolvedValueOnce({ ok: false, status: 503 }),
    )

    await expect(listClasses()).rejects.toMatchObject({
      name: 'DndApiError',
      code: 'not_found',
      status: 404,
    })
    await expect(listRaces()).rejects.toMatchObject({
      name: 'DndApiError',
      code: 'http_error',
      status: 503,
    })
  })

  it('convierte fallos de red y respuestas inválidas en errores de servicio', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn()
        .mockRejectedValueOnce(new Error('network internals'))
        .mockResolvedValueOnce({ ok: true, json: async () => ({ results: 'invalid' }) }),
    )

    await expect(listClasses()).rejects.toMatchObject({ code: 'network_error' })
    await expect(listClasses()).rejects.toMatchObject({ code: 'invalid_response' })
  })

  it('convierte un fallo al interpretar JSON en una respuesta inválida', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: true,
        json: async () => {
          throw new SyntaxError('invalid JSON')
        },
      }),
    )

    await expect(listClasses()).rejects.toMatchObject({
      name: 'DndApiError',
      code: 'invalid_response',
    })
  })

  it('rechaza identificadores vacíos antes de consultar la API', async () => {
    const fetchMock = vi.fn()
    vi.stubGlobal('fetch', fetchMock)

    await expect(getClassByIndex(' ')).rejects.toBeInstanceOf(DndApiError)
    expect(fetchMock).not.toHaveBeenCalled()
  })
})
