import { Flex } from 'antd'
import Texto from '../atoms/Texto'
import EnlaceSocial from '../molecules/EnlaceSocial'

const Styles = {
  pie: {
    background: 'var(--bg-alt)',
    borderTop: '1px solid var(--border)',
    padding: '32px 24px',
  },
}

const PiePagina = ({ nombre, correo = '' }) => {
  const anio = new Date().getFullYear()

  return (
    <footer style={Styles.pie}>
      <Flex vertical align="center" gap="small">
        <Texto secundario>
          {`© ${anio} ${nombre}. Todos los derechos reservados.`}
        </Texto>
        {correo && (
          <EnlaceSocial
            nombre="correo"
            etiqueta={correo}
            href={`mailto:${correo}`}
          />
        )}
      </Flex>
    </footer>
  )
}

export default PiePagina