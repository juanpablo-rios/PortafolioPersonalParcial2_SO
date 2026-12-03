import { useEffect, useRef, useState } from 'react'
import { validarContacto } from '../utils/validarContacto'

const VALORES_INICIALES = { nombre: '', correo: '', mensaje: '' }
const DURACION_MENSAJE = 4000

const useContactForm = () => {
  const [valores, setValores] = useState(VALORES_INICIALES)
  const [errores, setErrores] = useState({})
  const [enviado, setEnviado] = useState(false)
  const refs = useRef({})

  useEffect(() => {
    if (!enviado) {
      return undefined
    }

    const temporizador = setTimeout(
      () => setEnviado(false),
      DURACION_MENSAJE,
    )

    return () => clearTimeout(temporizador)
  }, [enviado])

  const registrarRef = (nombre) => (elemento) => {
    refs.current[nombre] = elemento
  }

  const manejarCambio = ({ target: { name, value } }) => {
    setValores((actuales) => ({ ...actuales, [name]: value }))
    setErrores((actuales) => ({ ...actuales, [name]: undefined }))
    setEnviado(false)
  }

  const manejarEnvio = () => {
    const nuevosErrores = validarContacto(valores)
    const camposConError = Object.keys(nuevosErrores)

    if (camposConError.length > 0) {
      setErrores(nuevosErrores)
      refs.current[camposConError[0]]?.focus()
      return
    }

    setErrores({})
    setValores(VALORES_INICIALES)
    setEnviado(true)
  }

  return {
    valores,
    errores,
    enviado,
    registrarRef,
    manejarCambio,
    manejarEnvio,
  }
}

export default useContactForm