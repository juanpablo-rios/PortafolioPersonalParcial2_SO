import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import BarraNavegacion from './BarraNavegacion'

const ENLACES = [
  { destino: 'experiencia', etiqueta: 'Experiencia' },
  { destino: 'contacto', etiqueta: 'Contacto' },
]

describe('BarraNavegacion', () => {
  it('muestra el nombre y la navegación principal', () => {
    render(<BarraNavegacion nombre="Juan Pablo Rios" enlaces={ENLACES} />)

    expect(screen.getByText('Juan Pablo Rios')).toBeInTheDocument()
    expect(
      screen.getByRole('navigation', { name: 'Navegación principal' }),
    ).toBeInTheDocument()
  })

  it('cada enlace apunta a su sección por ancla', () => {
    render(<BarraNavegacion nombre="Juan Pablo Rios" enlaces={ENLACES} />)

    expect(screen.getByRole('link', { name: 'Experiencia' })).toHaveAttribute(
      'href',
      '#experiencia',
    )
    expect(screen.getByRole('link', { name: 'Contacto' })).toHaveAttribute(
      'href',
      '#contacto',
    )
  })
})