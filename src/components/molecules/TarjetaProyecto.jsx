import { Card } from 'antd'
import Texto from '../atoms/Texto'
import EnlaceExterno from '../atoms/EnlaceExterno'
import Icono from '../atoms/Icono'

const TarjetaProyecto = ({ titulo, descripcion, imagen, repositorio }) => (
  <Card
    hoverable
    cover={
      <img
        src={imagen}
        alt={`Vista previa de ${titulo}`}
        style={{ height: 180, objectFit: 'cover' }}
      />
    }
  >
    <Card.Meta title={titulo} description={descripcion} />
    <Texto style={{ marginTop: 12 }}>
      <Icono nombre="github" />{' '}
      <EnlaceExterno href={repositorio}>Ver repositorio</EnlaceExterno>
    </Texto>
  </Card>
)

export default TarjetaProyecto