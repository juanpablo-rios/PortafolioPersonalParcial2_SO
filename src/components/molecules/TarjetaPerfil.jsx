import { Space } from 'antd'
import Avatar from '../atoms/Avatar'
import Titulo from '../atoms/Titulo'
import Texto from '../atoms/Texto'

const TarjetaPerfil = ({ nombre, rol, descripcion, imagen }) => (
  <Space orientation="vertical" align="center" size="middle">
    <Avatar src={imagen} alt={`Foto de ${nombre}`} />
    <Titulo nivel={1} style={{ margin: 0 }}>
      {nombre}
    </Titulo>
    <Texto secundario>{rol}</Texto>
    <Texto style={{ maxWidth: 560, textAlign: 'center' }}>
      {descripcion}
    </Texto>
  </Space>
)

export default TarjetaPerfil