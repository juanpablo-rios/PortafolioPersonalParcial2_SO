import { render, screen } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import PiePagina from './PiePagina'

describe('PiePagina', () => {
  beforeEach(() => {
    vi.useFakeTimers({ toFake: ['Date'] })
    vi.setSystemTime(new Date('2030-05-01T12:00:00'))
  })

  afterEach(() => {
    vi.useRealTimers()
  })

  it('muestra el año actual y los derechos de autor', () => {
    render(<PiePagina nombre="Juan Pablo Rios" correo="jpriosh@duocuc.cl" />)

    expect(
      screen.getByText('© 2030 Juan Pablo Rios. Todos los derechos reservados.'),
    ).toBeInTheDocument()
  })

  it('muestra el correo de contacto como enlace', () => {
    render(<PiePagina nombre="Juan Pablo Rios" correo="ju.riosh@duocuc.cl" />)

    expect(screen.getByText('ju.riosh@duocuc.cl')).toHaveAttribute(
      'href',
      'mailto:ju.riosh@duocuc.cl',
    )
  })
})