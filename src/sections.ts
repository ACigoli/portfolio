/** Seções da página, na ordem em que aparecem (menu, pontos laterais e contador). */
export const SECTIONS = [
  { id: 'sobre', label: 'Início' },
  { id: 'sobre-mim', label: 'Sobre mim' },
  { id: 'experiencias', label: 'Experiências' },
  { id: 'projetos', label: 'Projetos' },
  { id: 'contato', label: 'Contato' },
] as const

export const SECTION_IDS = SECTIONS.map((s) => s.id)
