/** Tipos do conteúdo do portfólio. Os componentes só leem estes dados. */

export type SocialId = 'email' | 'linkedin' | 'github' | 'whatsapp'

export interface SocialLink {
  id: SocialId
  label: string
  href: string
  /** Texto visível quando o link aparece por extenso (ex.: na seção Contato). */
  display?: string
}

export interface ExternalLink {
  label: string
  href: string
}

export interface Role {
  title: string
  period: string
  summary?: string
}

export interface ExperienceBlock {
  title: string
  items: string[]
}

export interface Experience {
  organization: string
  location: string
  roles: Role[]
  blocks?: ExperienceBlock[]
}

export interface Education {
  institution: string
  course: string
  period: string
  note?: string
}

export interface SkillGroup {
  title: string
  items: string[]
  context?: string
}

export type ProjectIcon = 'scale' | 'palette' | 'mobile' | 'certificate' | 'code' | 'basket'

export interface Project {
  id: string
  title: string
  category: string
  context: string
  contributions: string[]
  stack: string[]
  icon: ProjectIcon
  /** Cor de destaque da capa (hex). */
  accent: string
  links?: ExternalLink[]
  /** Observação exibida no fim do modal (ex.: por que não há código). */
  note?: string
}

export interface Principle {
  text: string
  pillar: string
}
