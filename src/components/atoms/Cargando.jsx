import { Flex, Spin, Typography } from 'antd'

const Cargando = ({ texto = 'Cargando...' }) => (
  <Flex vertical align="center" gap="small" role="status">
    <Spin />
    <Typography.Text type="secondary">{texto}</Typography.Text>
  </Flex>
)

export default Cargando