const PlantillaPortafolio = ({ navegacion, pie, children }) => (
  <>
    {navegacion}
    <main>{children}</main>
    {pie}
  </>
)

export default PlantillaPortafolio