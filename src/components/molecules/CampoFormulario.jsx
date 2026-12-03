import { Form } from 'antd'
import CampoTexto from '../atoms/CampoTexto'
import AreaTexto from '../atoms/AreaTexto'

const CampoFormulario = ({
  etiqueta,
  nombre,
  valor,
  onChange,
  error = '',
  tipo = 'texto',
  inputRef,
  ...resto
}) => {
  const Control = tipo === 'area' ? AreaTexto : CampoTexto

  return (
    <Form.Item
      label={etiqueta}
      validateStatus={error ? 'error' : ''}
      help={error}
    >
      <Control
        ref={inputRef}
        name={nombre}
        value={valor}
        onChange={onChange}
        {...resto}
      />
    </Form.Item>
  )
}

export default CampoFormulario