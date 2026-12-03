# Portafolio Personal

Aplicación web de una sola página (SPA) con mi portafolio personal: presentación, experiencia, estudios, proyectos y formulario de contacto. Desarrollada como evaluación de Desarrollo Front-End.

## Tecnologías

- React 19 + Vite
- Ant Design (librería de componentes de interfaz, usada en toda la aplicación)
- Vitest + React Testing Library (pruebas automatizadas)
- ESLint (calidad de código)

## Requisitos previos

- Node.js, en una versión LTS reciente (20.19 o superior, o 22.12 o superior)
- npm (viene incluido con Node.js)

## Instalación y ejecución en local

1. Clona el repositorio y entra a la carpeta del proyecto:

   ```bash
   git clone https://github.com/juanpablo-rios/PortafolioPersonalParcial2_SO.git
   cd PortafolioPersonalParcial2_SO
   ```

2. Instala las dependencias:

   ```bash
   npm install
   ```

3. Levanta el servidor de desarrollo:

   ```bash
   npm run dev
   ```

4. Abre http://localhost:5173/ en el navegador.

## Scripts disponibles

| Comando | Descripción |
|---|---|
| `npm run dev` | Levanta el servidor de desarrollo |
| `npm run build` | Genera la versión de producción en `dist/` |
| `npm run preview` | Sirve localmente la versión de producción |
| `npm run lint` | Revisa el código con ESLint |
| `npm run test` | Ejecuta todas las pruebas una sola vez |
| `npm run test:watch` | Ejecuta las pruebas en modo vigilancia |

## Secciones

- **Personal:** nombre, foto y descripción profesional.
- **Experiencia:** listado con empresa, cargo y período.
- **Estudios:** institución, título y año.
- **Proyectos:** grilla de proyectos con vista previa y título. Muestra un estado de carga, la lista o un mensaje cuando no hay proyectos.
- **Contacto:** enlaces a redes sociales y formulario con validación en el cliente (el envío es simulado, no hay servidor).
- **Footer:** año calculado con código, derechos de autor y correo de contacto.

La navegación es por anclas: la barra superior lleva a cada sección con desplazamiento suave.

## Arquitectura (Atomic Design)

```text
src/
├── assets/            # foto de perfil y capturas de proyectos
├── data/              # datos del portafolio (perfil, experiencia, estudios, proyectos, menú)
├── hooks/             # useContactForm, useProyectos
├── utils/             # validarContacto
├── components/
│   ├── atoms/         # Boton, CampoTexto, AreaTexto, Avatar, Titulo, Texto, Etiqueta, Icono, EnlaceExterno, Alerta, Cargando
│   ├── molecules/     # CampoFormulario, EnlaceSocial, TarjetaPerfil, ItemExperiencia, ItemEstudio, TarjetaProyecto, ItemMenu
│   ├── organisms/     # SeccionPersonal, SeccionExperiencia, SeccionEstudios, SeccionProyectos, SeccionContacto, BarraNavegacion, PiePagina
│   ├── templates/     # PlantillaPortafolio
│   └── pages/         # Inicio
└── test/              # configuración de Vitest (setup.js)
```

Los datos viven en `src/data/` y solo la página `Inicio` los importa. Desde ahí bajan por props: organismos, moléculas y átomos. Los átomos envuelven componentes de Ant Design y no conocen los datos.

## Hooks utilizados

- `useState`: valores, errores y estado de envío del formulario de contacto (`useContactForm`), y estado de la lista de proyectos (`useProyectos`).
- `useEffect`: carga de proyectos al montar el componente y limpieza automática del mensaje de éxito del formulario.
- `useRef`: enfocar el primer campo con error al enviar el formulario.
- Renderizado condicional en la sección de proyectos (cargando, lista o sin proyectos).

## Pruebas

```bash
npm run test
```

La suite cubre:

- Renderizado de los organismos (Personal, Experiencia, Estudios, Proyectos, Contacto, Navegación y Pie de página).
- Comportamiento del formulario de contacto: errores al enviar vacío, foco en el primer campo con error y mensaje de éxito al enviar datos válidos.
- Lógica del hook `useContactForm`.
- Renderizado de la página completa (`Inicio`).

## Personalizar el contenido

Los textos, enlaces e imágenes se editan en `src/data/` y `src/assets/`, sin tocar los componentes.
