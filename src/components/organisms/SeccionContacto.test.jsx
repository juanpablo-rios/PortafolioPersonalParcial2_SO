import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import SeccionContacto from './SeccionContacto'

const REDES = [
  { nombre: 'github', etiqueta: 'GitHub', href: 'https://github.com' },
  {
    nombre: 'linkedin',
    etiqueta: 'LinkedIn',
    href: 'https://www.linkedin.com',
  },
]

const renderizar = () =>
  render(<SeccionContacto redes={REDES} correo="ju.riosh.duocuc.cl" />)

describe('SeccionContacto', () => {
  it('muestra los enlaces a redes sociales', () => {
    renderizar()

    expect(screen.getByText('GitHub')).toHaveAttribute(
      'href',
      'https://github.com',
    )
    expect(screen.getByText('LinkedIn')).toBeInTheDocument()
  })

  it('muestra errores y enfoca el primer campo al enviar vacío', async () => {
    const usuario = userEvent.setup()
    renderizar()

    await usuario.click(
      screen.getByRole('button', { name: /enviar mensaje/i }),
    )

    expect(
      await screen.findByText('El nombre es obligatorio.'),
    ).toBeInTheDocument()
    expect(screen.getByText('El correo es obligatorio.')).toBeInTheDocument()
    expect(
      screen.getByText('El mensaje debe tener al menos 10 caracteres.'),
    ).toBeInTheDocument()
    expect(screen.getByLabelText('Nombre')).toHaveFocus()
  })

  it('muestra el mensaje de éxito al enviar datos válidos', async () => {
    const usuario = userEvent.setup()
    renderizar()

    await usuario.type(screen.getByLabelText('Nombre'), 'Juan Pablo Rios')
    await usuario.type(screen.getByLabelText('Correo'), 'ju.riosh@duocuc.cl')
    await usuario.type(
      screen.getByLabelText('Mensaje'),
      'Hola, me gustaría conversar contigo.',
    )
    await usuario.click(
      screen.getByRole('button', { name: /enviar mensaje/i }),
    )

    expect(await screen.findByText(/mensaje enviado/i)).toBeInTheDocument()
    expect(screen.getByLabelText('Nombre')).toHaveValue('')
  })
})