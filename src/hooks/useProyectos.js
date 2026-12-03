import { useEffect, useState } from 'react'

const useProyectos = (lista, retardo = 600) => {
  const [proyectos, setProyectos] = useState([])
  const [cargando, setCargando] = useState(true)

  useEffect(() => {
    const temporizador = setTimeout(() => {
      setProyectos(lista)
      setCargando(false)
    }, retardo)

    return () => clearTimeout(temporizador)
  }, [lista, retardo])

  return { proyectos, cargando }
}

export default useProyectos