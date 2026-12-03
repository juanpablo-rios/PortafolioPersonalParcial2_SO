import { Flex } from 'antd'
import Titulo from '../atoms/Titulo'
import ItemEstudio from '../molecules/ItemEstudio'

const Styles = {
  seccion: {
    maxWidth: 'var(--max-ancho)',
    margin: '0 auto',
    padding: '64px 24px',
  },
}

const SeccionEstudios = ({ items = [] }) => (
  <section id="estudios" style={Styles.seccion}>
    <Titulo nivel={2}>Estudios</Titulo>

    <Flex vertical gap="large">
      {items.map(({ id, institucion, titulo, anio }) => (
        <ItemEstudio
          key={id}
          institucion={institucion}
          titulo={titulo}
          anio={anio}
        />
      ))}
    </Flex>
  </section>
)

export default SeccionEstudios