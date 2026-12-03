import { Typography } from 'antd'

const ItemMenu = ({ destino, etiqueta }) => (
  <Typography.Link href={`#${destino}`}>{etiqueta}</Typography.Link>
)

export default ItemMenu