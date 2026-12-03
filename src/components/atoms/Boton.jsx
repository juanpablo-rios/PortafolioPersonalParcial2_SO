import { Button } from 'antd'

const Boton = ({ children, tipo = 'primary', icono, ...resto }) => (
  <Button type={tipo} icon={icono} {...resto}>
    {children}
  </Button>
)

export default Boton