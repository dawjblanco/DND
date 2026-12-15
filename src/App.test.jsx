import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import App from './App.jsx'

describe('aplicación DND', () => {
  it('monta la estructura principal de la aplicación', () => {
    render(<App />)

    expect(screen.getByRole('main', { name: 'DND' })).toBeInTheDocument()
  })
})
