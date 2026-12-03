import perfil from '../../data/perfil'
import experiencia from '../../data/experiencia'
import estudios from '../../data/estudios'
import proyectos from '../../data/proyectos'
import menu from '../../data/menu'
import PlantillaPortafolio from '../templates/PlantillaPortafolio'
import BarraNavegacion from '../organisms/BarraNavegacion'
import SeccionPersonal from '../organisms/SeccionPersonal'
import SeccionExperiencia from '../organisms/SeccionExperiencia'
import SeccionEstudios from '../organisms/SeccionEstudios'
import SeccionProyectos from '../organisms/SeccionProyectos'
import SeccionContacto from '../organisms/SeccionContacto'
import PiePagina from '../organisms/PiePagina'

const { nombre, rol, descripcion, imagen, correo, redes } = perfil

const Inicio = () => (
  <PlantillaPortafolio
    navegacion={<BarraNavegacion nombre={nombre} enlaces={menu} />}
    pie={<PiePagina nombre={nombre} correo={correo} />}
  >
    <SeccionPersonal
      nombre={nombre}
      rol={rol}
      descripcion={descripcion}
      imagen={imagen}
    />
    <SeccionExperiencia items={experiencia} />
    <SeccionEstudios items={estudios} />
    <SeccionProyectos items={proyectos} />
    <SeccionContacto redes={redes} correo={correo} />
  </PlantillaPortafolio>
)

export default Inicio