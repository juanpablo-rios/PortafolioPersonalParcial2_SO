import { Avatar as AvatarAnt } from 'antd'
import { UserOutlined } from '@ant-design/icons'

const Avatar = ({ src, alt = '', tamano = 160 }) => (
  <AvatarAnt src={src} alt={alt} size={tamano} icon={<UserOutlined />} />
)

export default Avatar