import { Typography } from 'antd'

const Texto = ({ children, secundario = false, ...resto }) => (
  <Typography.Paragraph
    type={secundario ? 'secondary' : undefined}
    style={{ margin: 0 }}
    {...resto}
  >
    {children}
  </Typography.Paragraph>
)

export default Texto