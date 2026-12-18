import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import useDemoCharacters from '../../context/useDemoCharacters.js'
import CharacterCreatePage from './CharacterCreatePage.jsx'

vi.mock('../../context/useDemoCharacters.js', () => ({
  default: vi.fn(),
}))

function renderCreatePage(initialEntry = '/personajes/crear') {
  const createCharacter = vi.fn(() => 'personaje-nuevo')
  const updateCharacter = vi.fn()

  useDemoCharacters.mockReturnValue({
    characters: [],
    createCharacter,
    updateCharacter,
  })

  render(
    <MemoryRouter initialEntries={[initialEntry]}>
      <Routes>
        <Route path="/personajes/crear" element={<CharacterCreatePage />} />
        <Route path="/personajes/:characterId/editar" element={<CharacterCreatePage />} />
      </Routes>
    </MemoryRouter>,
  )

  return { createCharacter, updateCharacter }
}

function completeRequiredFields() {
  fireEvent.change(screen.getByLabelText(/Nombre del personaje/), {
    target: { value: 'Aventurera de prueba' },
  })
  fireEvent.click(screen.getByRole('radio', { name: 'Humano' }))
  fireEvent.click(screen.getByRole('radio', { name: 'Guerrera' }))
}

afterEach(cleanup)

beforeEach(() => {
  vi.clearAllMocks()
})

describe('CharacterCreatePage', () => {
  it('bloquea el envío si faltan los campos obligatorios', () => {
    const { createCharacter } = renderCreatePage()

    fireEvent.click(screen.getByRole('button', { name: /crear personaje demo/i }))

    expect(screen.getByRole('status')).toHaveTextContent(
      'el nombre, una raza, una clase',
    )
    expect(createCharacter).not.toHaveBeenCalled()
  })

  it.each([
    ['2', 'menor que el mínimo'],
    ['20.5', 'no entero'],
  ])('rechaza el atributo %s (%s)', (score) => {
    const { createCharacter } = renderCreatePage()
    completeRequiredFields()
    fireEvent.change(screen.getByLabelText('Puntuación de Fuerza'), {
      target: { value: score },
    })

    fireEvent.click(screen.getByRole('button', { name: /crear personaje demo/i }))

    expect(screen.getByRole('status')).toHaveTextContent(
      'todos los atributos con puntuaciones enteras entre 3 y 20',
    )
    expect(createCharacter).not.toHaveBeenCalled()
  })

  it('acepta los límites 3 y 20 y guarda las puntuaciones de atributo', () => {
    const { createCharacter } = renderCreatePage()
    completeRequiredFields()
    fireEvent.change(screen.getByLabelText('Puntuación de Fuerza'), {
      target: { value: '3' },
    })
    fireEvent.change(screen.getByLabelText('Puntuación de Destreza'), {
      target: { value: '20' },
    })

    fireEvent.click(screen.getByRole('button', { name: /crear personaje demo/i }))

    expect(createCharacter).toHaveBeenCalledWith(
      expect.objectContaining({
        attributes: expect.objectContaining({ strength: 3, dexterity: 20 }),
      }),
    )
  })

  it('calcula los modificadores de atributo y los valores derivados', () => {
    renderCreatePage()

    expect(screen.getByLabelText('Modificador +3')).toBeInTheDocument()
    expect(screen.getByText('Iniciativa', { exact: true }).nextElementSibling).toHaveTextContent(
      '+3',
    )
    expect(
      screen.getByText('Percepción pasiva', { exact: true }).nextElementSibling,
    ).toHaveTextContent('12')

    fireEvent.change(screen.getByLabelText('Puntuación de Fuerza'), {
      target: { value: '3' },
    })
    fireEvent.change(screen.getByLabelText('Puntuación de Destreza'), {
      target: { value: '20' },
    })

    expect(screen.getByLabelText('Modificador -4')).toBeInTheDocument()
    expect(screen.getByText('Iniciativa', { exact: true }).nextElementSibling).toHaveTextContent(
      '+5',
    )
    expect(screen.getByText('CA base', { exact: true }).nextElementSibling).toHaveTextContent(
      '15',
    )
  })

  it('actualiza la raza y clase seleccionadas, e informa de subopciones no disponibles', () => {
    renderCreatePage()

    fireEvent.click(screen.getByRole('radio', { name: 'Humano' }))
    expect(screen.getByText('Seleccionada: Humano')).toBeInTheDocument()
    expect(screen.getByRole('article', { name: 'Detalle de la raza seleccionada' }))
      .toHaveTextContent('Velocidad: 30 pies')
    expect(screen.getByLabelText('Subraza')).toBeDisabled()
    expect(screen.getByLabelText('Subraza')).toHaveDisplayValue('Sin subraza / por decidir')

    fireEvent.click(screen.getByRole('radio', { name: 'Dracónido' }))
    expect(screen.getByText('Seleccionada: Dracónido')).toBeInTheDocument()
    expect(screen.getByRole('radio', { name: 'Dracónido' })).toBeChecked()
    expect(screen.getByRole('radio', { name: 'Humano' })).not.toBeChecked()

    fireEvent.click(screen.getByRole('radio', { name: 'Maga' }))
    expect(screen.getByText('Dado de golpe: d6')).toBeInTheDocument()
    expect(screen.getByLabelText('Subclase')).toBeDisabled()
    expect(screen.getByLabelText('Subclase')).toHaveDisplayValue('Aún por decidir')

    fireEvent.click(screen.getByRole('radio', { name: 'Guerrera' }))
    expect(screen.getByText('Dado de golpe: d10')).toBeInTheDocument()
    expect(screen.getByRole('radio', { name: 'Guerrera' })).toBeChecked()
  })

  it('muestra un estado de error al editar un personaje inexistente', () => {
    renderCreatePage('/personajes/no-existe/editar')

    expect(screen.getByRole('alert')).toHaveTextContent('No encontramos ese personaje demo')
    expect(screen.getByRole('link', { name: 'Volver a mis personajes' })).toHaveAttribute(
      'href',
      '/dashboard',
    )
  })
})
