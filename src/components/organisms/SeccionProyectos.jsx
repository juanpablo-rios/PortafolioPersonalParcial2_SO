import { Col, Row } from 'antd'
import Titulo from '../atoms/Titulo'
import Texto from '../atoms/Texto'
import Cargando from '../atoms/Cargando'
import TarjetaProyecto from '../molecules/TarjetaProyecto'
import useProyectos from '../../hooks/useProyectos'

const LISTA_VACIA = []

const Styles = {
  seccion: {
    maxWidth: 'var(--max-ancho)',
    margin: '0 auto',
    padding: '64px 24px',
  },
}

const SeccionProyectos = ({ items = LISTA_VACIA }) => {
  const { proyectos, cargando } = useProyectos(items)

  const renderizarContenido = () => {
    if (cargando) {
      return <Cargando texto="Cargando proyectos..." />
    }

    if (proyectos.length === 0) {
      return <Texto secundario>Aún no hay proyectos para mostrar.</Texto>
    }

    return (
      <Row gutter={[24, 24]}>
        {proyectos.map(({ id, titulo, descripcion, imagen, repositorio }) => (
          <Col key={id} xs={24} md={12}>
            <TarjetaProyecto
              titulo={titulo}
              descripcion={descripcion}
              imagen={imagen}
              repositorio={repositorio}
            />
          </Col>
        ))}
      </Row>
    )
  }

  return (
    <section id="proyectos" style={Styles.seccion}>
      <Titulo nivel={2}>Proyectos</Titulo>
      {renderizarContenido()}
    </section>
  )
}

export default SeccionProyectos