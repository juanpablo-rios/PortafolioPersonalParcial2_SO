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
      htmlFor={nombre}
      validateStatus={error ? 'error' : ''}
      help={error}
    >
      <Control
        id={nombre}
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