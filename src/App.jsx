import perfil from './data/perfil'
import experiencia from './data/experiencia'
import estudios from './data/estudios'
import proyectos from './data/proyectos'
import menu from './data/menu'
import BarraNavegacion from './components/organisms/BarraNavegacion'
import SeccionPersonal from './components/organisms/SeccionPersonal'
import SeccionExperiencia from './components/organisms/SeccionExperiencia'
import SeccionEstudios from './components/organisms/SeccionEstudios'
import SeccionProyectos from './components/organisms/SeccionProyectos'
import SeccionContacto from './components/organisms/SeccionContacto'
import PiePagina from './components/organisms/PiePagina'

const App = () => (
  <>
    <BarraNavegacion nombre={perfil.nombre} enlaces={menu} />
    <main>
      <SeccionPersonal
        nombre={perfil.nombre}
        rol={perfil.rol}
        descripcion={perfil.descripcion}
        imagen={perfil.imagen}
      />
      <SeccionExperiencia items={experiencia} />
      <SeccionEstudios items={estudios} />
      <SeccionProyectos items={proyectos} />
      <SeccionContacto redes={perfil.redes} correo={perfil.correo} />
    </main>
    <PiePagina nombre={perfil.nombre} correo={perfil.correo} />
  </>
)

export default App