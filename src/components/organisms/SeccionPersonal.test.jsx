import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import SeccionPersonal from './SeccionPersonal'

const PERFIL = {
  nombre: 'Juan Pablo Rios',
  rol: 'Estudiante de Analista Programador',
  descripcion: 'Me interesa el desarrollo de software.',
  imagen: 'avatar.webp',
}

describe('SeccionPersonal', () => {
  it('muestra nombre, rol y descripción', () => {
    render(<SeccionPersonal {...PERFIL} />)

    expect(
      screen.getByRole('heading', { name: PERFIL.nombre, level: 1 }),
    ).toBeInTheDocument()
    expect(screen.getByText(PERFIL.rol)).toBeInTheDocument()
    expect(screen.getByText(PERFIL.descripcion)).toBeInTheDocument()
  })

  it('muestra la foto con su texto alternativo', () => {
    render(<SeccionPersonal {...PERFIL} />)

    expect(
      screen.getByAltText(`Foto de ${PERFIL.nombre}`),
    ).toHaveAttribute('src', PERFIL.imagen)
  })
})