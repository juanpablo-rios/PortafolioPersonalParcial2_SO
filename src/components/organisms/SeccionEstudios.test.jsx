import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import SeccionEstudios from './SeccionEstudios'

const ITEMS = [
  {
    id: 1,
    institucion: 'Duoc UC',
    titulo: 'Analista Programador',
    anio: 'Cursando 2025 - 2026',
  },
]

describe('SeccionEstudios', () => {
  it('muestra el título de la sección', () => {
    render(<SeccionEstudios items={ITEMS} />)

    expect(
      screen.getByRole('heading', { name: 'Estudios', level: 2 }),
    ).toBeInTheDocument()
  })

  it('muestra institución, título y año', () => {
    render(<SeccionEstudios items={ITEMS} />)

    expect(screen.getByText('Analista Programador')).toBeInTheDocument()
    expect(screen.getByText('Duoc UC')).toBeInTheDocument()
    expect(screen.getByText('Cursando 2025 - 2026')).toBeInTheDocument()
  })
})