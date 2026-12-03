import { Typography } from 'antd'

const EnlaceExterno = ({ href, children, ...resto }) => (
  <Typography.Link
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    {...resto}
  >
    {children}
  </Typography.Link>
)

export default EnlaceExterno