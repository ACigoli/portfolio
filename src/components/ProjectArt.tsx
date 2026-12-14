import { pad2 } from '../lib/utils'
import type { Projeto } from '../types'

/** Arte gerada do card (gradientes com as cores do projeto) ou a imagem de capa. */
export function ProjectArt({ p, i }: { p: Projeto; i: number }) {
  if (p.imagem) return <img className="art" src={p.imagem} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
  const [glow, base] = p.cor
  const background = `radial-gradient(circle at ${20 + ((i * 13) % 60)}% ${30 + ((i * 17) % 50)}%, ${glow}cc, transparent 55%),
    linear-gradient(${120 + i * 35}deg, ${base}, #0c0d0f)`
  return (
    <>
      <div className="art" style={{ background }} />
      <span className="num">{pad2(i + 1)}</span>
    </>
  )
}
