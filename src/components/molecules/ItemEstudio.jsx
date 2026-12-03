import { Space } from 'antd';

import Titulo from '../atoms/Titulo';
import Texto from '../atoms/Texto';
import Etiqueta from '../atoms/Etiqueta';

const ItemEstudio = ({ institucion, titulo, anio }) => {
  return (
    <Space orientation="vertical" size={4}>
      <Titulo nivel={4} style={{ margin: 0 }}>
        {titulo}
      </Titulo>

      <Texto secundario>
        {institucion}
      </Texto>

      {anio && (
        <Etiqueta color="green">
          {anio}
        </Etiqueta>
      )}
    </Space>
  );
};

export default ItemEstudio;