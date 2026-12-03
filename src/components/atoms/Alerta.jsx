import { Alert } from 'antd'

const Alerta = ({ tipo = 'success', mensaje, ...resto }) => (
  <Alert type={tipo} title={mensaje} showIcon {...resto} />
)

export default Alerta