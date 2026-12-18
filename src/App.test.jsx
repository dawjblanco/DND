import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import App from './App.jsx'

afterEach(() => {
  cleanup()
  vi.clearAllMocks()
  window.location.hash = '#/'
})

describe('aplicación DND', () => {
  it('muestra la página de inicio con navegación y llamada a la acción', () => {
    window.location.hash = '#/'

    render(<App />)

    expect(screen.getByRole('heading', { name: /tu aventura.*sobre la mesa/i })).toBeInTheDocument()
    expect(screen.getByRole('navigation', { name: 'Navegación principal' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Abrir tu cuaderno' })).toHaveAttribute(
      'href',
      '#/dashboard',
    )
    expect(screen.getByRole('link', { name: 'Empezar aventura' })).toHaveAttribute(
      'href',
      '#/dashboard',
    )
    expect(screen.getByRole('link', { name: 'Saltar al contenido' })).toHaveAttribute(
      'href',
      '#home-content',
    )

    const homeContent = document.getElementById('home-content')
    const mapStage = document.getElementById('mapa')
    homeContent.scrollIntoView = vi.fn()
    mapStage.scrollIntoView = vi.fn()

    fireEvent.click(screen.getByRole('link', { name: 'Saltar al contenido' }))

    expect(homeContent.scrollIntoView).toHaveBeenCalledWith({
      behavior: 'smooth',
      block: 'start',
    })
    expect(window.location.hash).toBe('#/')

    fireEvent.click(screen.getByRole('link', { name: 'Inicio' }))
    expect(mapStage.scrollIntoView).toHaveBeenCalledWith({
      behavior: 'smooth',
      block: 'start',
    })
    expect(window.location.hash).toBe('#/')

    fireEvent.click(screen.getByRole('link', { name: 'Empezar aventura' }))
    expect(screen.getByRole('heading', { name: 'Tus personajes' })).toBeInTheDocument()
    expect(window.location.hash).toBe('#/dashboard')
  })

  it('muestra el panel demostrativo al acceder a la ruta hash /dashboard', () => {
    window.location.hash = '#/dashboard'

    render(<App />)

    expect(screen.getByRole('heading', { name: 'Bienvenido, viajero.' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Tus personajes' })).toBeInTheDocument()
    expect(screen.getAllByText('Personaje ficticio · Demo')).toHaveLength(2)
    expect(screen.getByRole('link', { name: 'Saltar al contenido' })).toHaveAttribute(
      'href',
      '#dashboard-content',
    )
    expect(screen.getByRole('link', { name: 'Explorar personajes' })).toHaveAttribute(
      'href',
      '#personajes',
    )

    const characters = document.getElementById('personajes')
    const dashboardContent = document.getElementById('dashboard-content')
    characters.scrollIntoView = vi.fn()
    dashboardContent.scrollIntoView = vi.fn()

    fireEvent.click(screen.getByRole('link', { name: 'Mis personajes' }))

    expect(characters.scrollIntoView).toHaveBeenCalledWith({
      behavior: 'smooth',
      block: 'start',
    })
    expect(window.location.hash).toBe('#/dashboard')

    fireEvent.click(screen.getByRole('link', { name: 'Saltar al contenido' }))

    expect(dashboardContent.scrollIntoView).toHaveBeenCalledWith({
      behavior: 'smooth',
      block: 'start',
    })
    expect(document.activeElement).toBe(dashboardContent)
    expect(window.location.hash).toBe('#/dashboard')
  })

  it('mantiene el foco en el diálogo de eliminación y lo devuelve al cerrarlo', async () => {
    window.location.hash = '#/dashboard'

    render(<App />)

    const opener = screen.getAllByRole('button', { name: /^Eliminar / })[0]
    opener.focus()
    fireEvent.click(opener)

    const cancelButton = screen.getByRole('button', { name: 'Cancelar' })
    const confirmButton = screen.getByRole('button', { name: 'Confirmar eliminación' })
    expect(document.activeElement).toBe(cancelButton)

    opener.focus()
    fireEvent.keyDown(opener, { key: 'Tab' })
    expect(document.activeElement).toBe(cancelButton)

    fireEvent.keyDown(confirmButton, { key: 'Tab' })
    expect(document.activeElement).toBe(cancelButton)
    fireEvent.keyDown(cancelButton, { key: 'Tab', shiftKey: true })
    expect(document.activeElement).toBe(confirmButton)

    fireEvent.keyDown(document, { key: 'Escape' })
    expect(screen.queryByRole('alertdialog')).not.toBeInTheDocument()
    await waitFor(() => expect(document.activeElement).toBe(opener))

    fireEvent.click(opener)
    fireEvent.click(screen.getByRole('button', { name: 'Confirmar eliminación' }))
    await waitFor(() => {
      expect(document.activeElement).toBe(
        screen.getAllByRole('button', { name: /^Eliminar / })[0],
      )
    })
  })

  it('muestra la ficha ficticia al acceder a la ruta hash /ficha/demo', () => {
    window.location.hash = '#/ficha/demo'

    render(<App />)

    expect(screen.getByRole('heading', { name: 'Liora Hojaclara' })).toBeInTheDocument()
    expect(screen.getByText('Mediana · Exploradora')).toBeInTheDocument()
    expect(screen.getByLabelText('Nivel 3')).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Atributos principales' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Competencias' })).toBeInTheDocument()
    expect(screen.getAllByRole('definition')).toHaveLength(6)
    expect(screen.getByRole('img', { name: /silueta ilustrada de liora hojaclara/i })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Saltar al contenido' })).toHaveAttribute(
      'href',
      '#character-content',
    )
  })

  it('ofrece volver al dashboard al abrir una ficha demo inexistente tras recargar', async () => {
    window.location.hash = '#/personajes/personaje-efimero'

    render(<App />)

    expect(screen.getByRole('heading', { name: 'No encontramos ese personaje' })).toBeInTheDocument()
    expect(screen.getByText(/ya se haya eliminado o que no pertenezca a esta sesión demo/i))
      .toBeInTheDocument()
    const dashboardLink = screen.getByRole('link', { name: 'Volver a mis personajes' })
    expect(dashboardLink).toHaveAttribute('href', '#/dashboard')

    fireEvent.click(dashboardLink)

    expect(await screen.findByRole('heading', { name: 'Tus personajes' })).toBeInTheDocument()
  })

  it('valida los datos y completa el CRUD demo solo durante la sesión en memoria', async () => {
    window.location.hash = '#/personajes/crear'

    render(<App />)

    expect(await screen.findByRole('heading', { name: 'Forja a tu héroe' })).toBeInTheDocument()
    expect(screen.getByRole('note')).toHaveTextContent(
      'Modo DEMO: estos cambios solo se mantienen en React en memoria.',
    )
    fireEvent.click(screen.getByRole('button', { name: /crear personaje demo/i }))
    expect(screen.getByRole('status')).toHaveTextContent('el nombre, una raza, una clase')

    fireEvent.change(screen.getByLabelText(/Nombre del personaje/), {
      target: { value: 'Liora Hojaclara' },
    })
    fireEvent.click(screen.getByRole('radio', { name: 'Humano' }))
    fireEvent.click(screen.getByRole('radio', { name: 'Guerrera' }))
    expect(await screen.findByText('Dado de golpe: d10')).toBeInTheDocument()
    expect(screen.getByText('Iniciativa', { exact: true }).nextElementSibling).toHaveTextContent('+3')
    expect(screen.getByText('Percepción pasiva', { exact: true }).nextElementSibling).toHaveTextContent('12')
    expect(screen.getByText('CA base', { exact: true }).nextElementSibling).toHaveTextContent('13')
    expect(
      screen.getByText('PG iniciales (nivel 1)', { exact: true }).nextElementSibling,
    ).toHaveTextContent('11 PG')

    fireEvent.change(screen.getByLabelText('Puntuación de Destreza'), { target: { value: '' } })
    expect(screen.getByText('Iniciativa', { exact: true }).nextElementSibling).toHaveTextContent(
      'Completa Destreza',
    )
    fireEvent.change(screen.getByLabelText('Puntuación de Destreza'), { target: { value: '16' } })

    fireEvent.change(screen.getByLabelText('Puntuación de Fuerza'), {
      target: { value: '21' },
    })
    fireEvent.click(screen.getByRole('button', { name: /crear personaje demo/i }))
    expect(screen.getByRole('status')).toHaveTextContent(
      'todos los atributos con puntuaciones enteras entre 3 y 20',
    )

    fireEvent.change(screen.getByLabelText('Puntuación de Fuerza'), {
      target: { value: '10' },
    })
    fireEvent.click(screen.getByRole('button', { name: /crear personaje demo/i }))
    expect(await screen.findByRole('heading', { name: 'Liora Hojaclara' })).toBeInTheDocument()
    expect(screen.getByText('Ficha de personaje · DEMO')).toBeInTheDocument()
    expect(screen.getByText(/se perderán al recargar la página/i)).toBeInTheDocument()

    fireEvent.click(screen.getByRole('link', { name: 'Editar' }))
    expect(await screen.findByRole('heading', { name: 'Edita a tu héroe' })).toBeInTheDocument()
    expect(screen.getByLabelText(/Nombre del personaje/)).toHaveValue('Liora Hojaclara')
    fireEvent.change(screen.getByLabelText(/Nombre del personaje/), {
      target: { value: 'Liora la Exploradora' },
    })
    fireEvent.click(screen.getByRole('button', { name: /guardar cambios demo/i }))
    expect(await screen.findByRole('heading', { name: 'Liora la Exploradora' })).toBeInTheDocument()

    fireEvent.click(screen.getByRole('link', { name: 'Mis personajes' }))
    expect(await screen.findByRole('heading', { name: 'Tus personajes' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Liora la Exploradora' })).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: 'Eliminar Liora la Exploradora' }))
    expect(screen.getByRole('alertdialog')).toHaveTextContent('se perderá al recargar la página')
    fireEvent.click(screen.getByRole('button', { name: 'Confirmar eliminación' }))
    expect(screen.queryByRole('heading', { name: 'Liora la Exploradora' })).not.toBeInTheDocument()

    cleanup()
    window.location.hash = '#/dashboard'
    render(<App />)
    expect(screen.getByText('2 fichas demo')).toBeInTheDocument()
    expect(screen.queryByRole('heading', { name: 'Liora la Exploradora' })).not.toBeInTheDocument()
  })
})
