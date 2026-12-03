import { Space } from 'antd'
import Titulo from '../atoms/Titulo'
import Texto from '../atoms/Texto'
import Etiqueta from '../atoms/Etiqueta'

const ItemExperiencia = ({ empresa, cargo, periodo }) => (
  <Space orientation="vertical" size={4}>
    <Titulo nivel={4} style={{ margin: 0 }}>
      {cargo}
    </Titulo>
    <Texto secundario>{empresa}</Texto>
    <Etiqueta>{periodo}</Etiqueta>
  </Space>
)

export default ItemExperiencia