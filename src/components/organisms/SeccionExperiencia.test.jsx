import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import SeccionExperiencia from './SeccionExperiencia'

const ITEMS = [
  {
    id: 1,
    empresa: 'Duoc UC',
    cargo: 'Taller de Base de Datos',
    periodo: 'Mar 2026 – cursando',
  },
  {
    id: 2,
    empresa: 'Duoc UC',
    cargo: 'Desarrollo Fullstack II',
    periodo: 'Mar 2026 – cursando',
  },
]

describe('SeccionExperiencia', () => {
  it('muestra el título de la sección', () => {
    render(<SeccionExperiencia items={ITEMS} />)

    expect(
      screen.getByRole('heading', { name: 'Experiencia', level: 2 }),
    ).toBeInTheDocument()
  })

  it('muestra cada ítem con empresa y período', () => {
    render(<SeccionExperiencia items={ITEMS} />)

    ITEMS.forEach(({ cargo }) => {
      expect(screen.getByText(cargo)).toBeInTheDocument()
    })
    expect(screen.getAllByText('Duoc UC')).toHaveLength(ITEMS.length)
    expect(screen.getAllByText('Mar 2026 – cursando')).toHaveLength(
      ITEMS.length,
    )
  })
})