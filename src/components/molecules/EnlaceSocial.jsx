import { Space } from 'antd'
import Icono from '../atoms/Icono'
import EnlaceExterno from '../atoms/EnlaceExterno'

const EnlaceSocial = ({ nombre, href, etiqueta }) => (
  <Space size={6}>
    <Icono nombre={nombre} />
    <EnlaceExterno href={href}>{etiqueta}</EnlaceExterno>
  </Space>
)

export default EnlaceSocials