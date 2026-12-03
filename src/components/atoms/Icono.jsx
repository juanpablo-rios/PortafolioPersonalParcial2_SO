import {
  GithubOutlined,
  LinkedinOutlined,
  MailOutlined,
} from '@ant-design/icons'

const ICONOS = {
  github: GithubOutlined,
  linkedin: LinkedinOutlined,
  correo: MailOutlined,
}

const Icono = ({ nombre, ...resto }) => {
  const IconoSeleccionado = ICONOS[nombre]

  if (!IconoSeleccionado) {
    return null
  }

  return <IconoSeleccionado {...resto} />
}

export default Icono