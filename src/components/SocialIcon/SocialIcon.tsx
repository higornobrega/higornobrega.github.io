import { FaEnvelope, FaGithub, FaLinkedinIn, FaWhatsapp } from 'react-icons/fa6'
import type { SocialId } from '../../data/types'

const ICONS = {
  email: FaEnvelope,
  linkedin: FaLinkedinIn,
  github: FaGithub,
  whatsapp: FaWhatsapp,
} satisfies Record<SocialId, unknown>

export function SocialIcon({ id }: { id: SocialId }) {
  const Icon = ICONS[id]
  return <Icon aria-hidden focusable={false} />
}
