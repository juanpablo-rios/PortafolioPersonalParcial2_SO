import { act, renderHook } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import useContactForm from './useContactForm'

const escribir = (result, name, value) => {
  act(() => result.current.manejarCambio({ target: { name, value } }))
}

describe('useContactForm', () => {
  it('muestra errores al enviar el formulario vacío', () => {
    const { result } = renderHook(() => useContactForm())

    act(() => result.current.manejarEnvio())

    expect(result.current.errores.nombre).toBeDefined()
    expect(result.current.errores.correo).toBeDefined()
    expect(result.current.errores.mensaje).toBeDefined()
    expect(result.current.enviado).toBe(false)
  })

  it('envía y limpia el formulario cuando los datos son válidos', () => {
    const { result } = renderHook(() => useContactForm())

    escribir(result, 'nombre', 'Juan Pablo')
    escribir(result, 'correo', 'jp@correo.cl')
    escribir(result, 'mensaje', 'Hola, me gustaría conversar.')
    act(() => result.current.manejarEnvio())

    expect(result.current.enviado).toBe(true)
    expect(result.current.valores.nombre).toBe('')
    expect(result.current.errores).toEqual({})
  })

  it('borra el error de un campo cuando el usuario lo corrige', () => {
    const { result } = renderHook(() => useContactForm())

    act(() => result.current.manejarEnvio())
    escribir(result, 'nombre', 'Juan Pablo')

    expect(result.current.errores.nombre).toBeUndefined()
    expect(result.current.errores.correo).toBeDefined()
  })
})