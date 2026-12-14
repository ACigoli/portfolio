// Ícones das tecnologias: cada arquivo em src/assets/tech vira uma chave (nome sem .svg).
const files = import.meta.glob<string>('../assets/tech/*.svg', { eager: true, import: 'default', query: '?url' })

export const TECH_ICONS: Record<string, string> = Object.fromEntries(
  Object.entries(files).map(([path, url]) => [path.split('/').pop()!.replace('.svg', ''), url]),
)

/** Ícones escuros que precisam ser invertidos para aparecer no fundo preto. */
export const INVERT = ['github', 'linux', 'prisma']
