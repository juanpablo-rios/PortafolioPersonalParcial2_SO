import { Flex } from 'antd'
import Titulo from '../atoms/Titulo'
import ItemExperiencia from '../molecules/ItemExperiencia'

const Styles = {
  seccion: {
    maxWidth: 'var(--max-ancho)',
    margin: '0 auto',
    padding: '64px 24px',
  },
}

const SeccionExperiencia = ({ items = [] }) => (
  <section id="experiencia" style={Styles.seccion}>
    <Titulo nivel={2}>Experiencia</Titulo>

    <Flex vertical gap="large">
      {items.map(({ id, empresa, cargo, periodo }) => (
        <ItemExperiencia
          key={id}
          empresa={empresa}
          cargo={cargo}
          periodo={periodo}
        />
      ))}
    </Flex>
  </section>
)

export default SeccionExperiencia