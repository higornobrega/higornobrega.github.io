export const NAV_SECTIONS = [
  { id: 'inicio', label: 'Início' },
  { id: 'sobre', label: 'Sobre' },
  { id: 'curriculo', label: 'Experiência' },
  { id: 'projetos', label: 'Projetos' },
] as const

export const NAV_SECTION_IDS = NAV_SECTIONS.map((section) => section.id)
