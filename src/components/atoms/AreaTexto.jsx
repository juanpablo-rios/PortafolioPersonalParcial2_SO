import { Input } from 'antd'

const AreaTexto = ({ filas = 4, ...resto }) => (
  <Input.TextArea rows={filas} {...resto} />
)

export default AreaTexto