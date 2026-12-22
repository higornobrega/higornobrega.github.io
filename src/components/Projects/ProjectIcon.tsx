import {
  FaBasketShopping,
  FaCertificate,
  FaCode,
  FaMobileScreenButton,
  FaPalette,
  FaScaleBalanced,
} from 'react-icons/fa6'
import type { ProjectIcon as ProjectIconName } from '../../data/types'

const ICONS = {
  scale: FaScaleBalanced,
  palette: FaPalette,
  mobile: FaMobileScreenButton,
  certificate: FaCertificate,
  code: FaCode,
  basket: FaBasketShopping,
} satisfies Record<ProjectIconName, unknown>

export function ProjectIcon({ name }: { name: ProjectIconName }) {
  const Icon = ICONS[name]
  return <Icon aria-hidden focusable={false} />
}
