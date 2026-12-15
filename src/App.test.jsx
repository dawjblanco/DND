import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import App from './App.jsx'

afterEach(() => {
  cleanup()
  window.location.hash = '#/'
})

describe('aplicación DND', () => {
  it('muestra la página de inicio con navegación y llamada a la acción', () => {
    window.location.hash = '#/'

    render(<App />)

    expect(screen.getByRole('heading', { name: /tu aventura.*sobre la mesa/i })).toBeInTheDocument()
    expect(screen.getByRole('navigation', { name: 'Navegación principal' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Empezar aventura' })).toHaveAttribute('href', '#mapa')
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

    fireEvent.click(screen.getByRole('link', { name: 'Empezar aventura' }))
    expect(mapStage.scrollIntoView).toHaveBeenCalledWith({
      behavior: 'smooth',
      block: 'start',
    })
    expect(window.location.hash).toBe('#/')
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
})
