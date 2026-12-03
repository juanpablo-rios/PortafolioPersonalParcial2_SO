import { act, render, screen } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import SeccionProyectos from './SeccionProyectos'

const ITEMS = [
  {
    id: 1,
    titulo: 'Proyecto Uno',
    descripcion: 'Descripción del primer proyecto.',
    imagen: 'uno.webp',
    repositorio: 'https://github.com/usuario/uno',
  },
  {
    id: 2,
    titulo: 'Proyecto Dos',
    descripcion: 'Descripción del segundo proyecto.',
    imagen: 'dos.webp',
    repositorio: 'https://github.com/usuario/dos',
  },
]

const SIN_PROYECTOS = []

const terminarCarga = () => {
  act(() => {
    vi.runAllTimers()
  })
}

describe('SeccionProyectos', () => {
  beforeEach(() => {
    vi.useFakeTimers()
  })

  afterEach(() => {
    vi.useRealTimers()
  })

  it('muestra el estado de carga antes de tener los proyectos', () => {
    render(<SeccionProyectos items={ITEMS} />)

    expect(screen.getByText('Cargando proyectos...')).toBeInTheDocument()
    expect(screen.queryByText('Proyecto Uno')).not.toBeInTheDocument()
  })

  it('muestra los proyectos con enlace al repositorio al terminar la carga', () => {
    render(<SeccionProyectos items={ITEMS} />)
    terminarCarga()

    expect(screen.queryByText('Cargando proyectos...')).not.toBeInTheDocument()
    expect(screen.getByText('Proyecto Uno')).toBeInTheDocument()
    expect(screen.getByText('Proyecto Dos')).toBeInTheDocument()
    expect(screen.getAllByText('Ver repositorio')[0]).toHaveAttribute(
      'href',
      'https://github.com/usuario/uno',
    )
  })

  it('muestra un mensaje cuando no hay proyectos', () => {
    render(<SeccionProyectos items={SIN_PROYECTOS} />)
    terminarCarga()

    expect(
      screen.getByText('Aún no hay proyectos para mostrar.'),
    ).toBeInTheDocument()
  })
})