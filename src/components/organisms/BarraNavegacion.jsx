import { Flex } from 'antd'
import Titulo from '../atoms/Titulo'
import ItemMenu from '../molecules/ItemMenu'

const Styles = {
  barra: {
    position: 'sticky',
    top: 0,
    zIndex: 10,
    background: 'var(--bg)',
    borderBottom: '1px solid var(--border)',
  },
  contenido: {
    maxWidth: 'var(--max-ancho)',
    margin: '0 auto',
    padding: '12px 24px',
  },
}

const BarraNavegacion = ({ nombre, enlaces = [] }) => (
  <nav aria-label="Navegación principal" style={Styles.barra}>
    <Flex
      justify="space-between"
      align="center"
      wrap
      gap="middle"
      style={Styles.contenido}
    >
      <Titulo nivel={5} style={{ margin: 0 }}>
        {nombre}
      </Titulo>
      <Flex gap="large" wrap>
        {enlaces.map(({ destino, etiqueta }) => (
          <ItemMenu key={destino} destino={destino} etiqueta={etiqueta} />
        ))}
      </Flex>
    </Flex>
  </nav>
)

export default BarraNavegacion