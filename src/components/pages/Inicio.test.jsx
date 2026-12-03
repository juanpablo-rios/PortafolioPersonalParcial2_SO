import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import Inicio from './Inicio'
import perfil from '../../data/perfil'
import proyectos from '../../data/proyectos'

describe('Inicio', () => {
  it('muestra las secciones de la pauta', async () => {
    render(<Inicio />)

    expect(
      screen.getByRole('heading', { name: perfil.nombre, level: 1 }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { name: 'Experiencia', level: 2 }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { name: 'Estudios', level: 2 }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { name: 'Proyectos', level: 2 }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { name: 'Contacto', level: 2 }),
    ).toBeInTheDocument()
    expect(screen.getByRole('contentinfo')).toBeInTheDocument()

    expect(await screen.findAllByText('Ver repositorio')).toHaveLength(
      proyectos.length,
    )
  })

  it('incluye la navegación y el contenido principal', () => {
    render(<Inicio />)

    expect(
      screen.getByRole('navigation', { name: 'Navegación principal' }),
    ).toBeInTheDocument()
    expect(screen.getByRole('main')).toBeInTheDocument()
  })
})