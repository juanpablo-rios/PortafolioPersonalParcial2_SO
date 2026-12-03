import { Typography } from 'antd'

const Titulo = ({ children, nivel = 2, ...resto }) => (
  <Typography.Title level={nivel} {...resto}>
    {children}
  </Typography.Title>
)

export default Titulo