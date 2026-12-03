import TarjetaPerfil from '../molecules/TarjetaPerfil'

const Styles = {
  seccion: {
    maxWidth: 'var(--max-ancho)',
    margin: '0 auto',
    padding: '96px 24px 64px',
    textAlign: 'center',
  },
}

const SeccionPersonal = ({ nombre, rol, descripcion, imagen }) => (
  <section id="personal" style={Styles.seccion}>
    <TarjetaPerfil
      nombre={nombre}
      rol={rol}
      descripcion={descripcion}
      imagen={imagen}
    />
  </section>
)

export default SeccionPersonal