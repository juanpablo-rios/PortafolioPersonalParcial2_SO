import { Form, Space } from 'antd'
import Titulo from '../atoms/Titulo'
import Boton from '../atoms/Boton'
import Alerta from '../atoms/Alerta'
import CampoFormulario from '../molecules/CampoFormulario'
import EnlaceSocial from '../molecules/EnlaceSocial'
import useContactForm from '../../hooks/useContactForm'

const Styles = {
  seccion: {
    maxWidth: 560,
    margin: '0 auto',
    padding: '64px 24px',
  },
  redes: {
    marginBottom: 24,
  },
}

const SeccionContacto = ({ redes = [], correo = '' }) => {
  const {
    valores,
    errores,
    enviado,
    registrarRef,
    manejarCambio,
    manejarEnvio,
  } = useContactForm()

  return (
    <section id="contacto" style={Styles.seccion}>
      <Titulo nivel={2}>Contacto</Titulo>

      <Space size="large" wrap style={Styles.redes}>
        {redes.map(({ nombre, etiqueta, href }) => (
          <EnlaceSocial
            key={nombre}
            nombre={nombre}
            etiqueta={etiqueta}
            href={href}
          />
        ))}
        {correo && (
          <EnlaceSocial
            nombre="correo"
            etiqueta={correo}
            href={`mailto:${correo}`}
          />
        )}
      </Space>

      <Form layout="vertical" onFinish={manejarEnvio}>
        <CampoFormulario
          etiqueta="Nombre"
          nombre="nombre"
          valor={valores.nombre}
          onChange={manejarCambio}
          error={errores.nombre}
          inputRef={registrarRef('nombre')}
        />
        <CampoFormulario
          etiqueta="Correo"
          nombre="correo"
          valor={valores.correo}
          onChange={manejarCambio}
          error={errores.correo}
          inputRef={registrarRef('correo')}
        />
        <CampoFormulario
          etiqueta="Mensaje"
          nombre="mensaje"
          tipo="area"
          valor={valores.mensaje}
          onChange={manejarCambio}
          error={errores.mensaje}
          inputRef={registrarRef('mensaje')}
        />

        <Boton htmlType="submit">Enviar mensaje</Boton>
      </Form>

      {enviado && (
        <Alerta
          mensaje="Mensaje enviado. ¡Gracias por escribirme!"
          style={{ marginTop: 16 }}
        />
      )}
    </section>
  )
}

export default SeccionContacto