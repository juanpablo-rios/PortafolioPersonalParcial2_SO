const PATRON_CORREO = /^\S+@\S+$/i

export const validarContacto = (valores) => {
  const errores = {}
  const nombre = valores.nombre ? valores.nombre.trim() : ''
  const correo = valores.correo ? valores.correo.trim() : ''
  const mensaje = valores.mensaje ? valores.mensaje.trim() : ''

  if (nombre === '') {
    errores.nombre = 'El nombre es obligatorio.'
  }

  if (correo === '') {
    errores.correo = 'El correo es obligatorio.'
  } else if (!PATRON_CORREO.test(correo)) {
    errores.correo = 'Ingresa un correo válido.'
  }

  if (mensaje.length < 10) {
    errores.mensaje = 'El mensaje debe tener al menos 10 caracteres.'
  }

  return errores
}