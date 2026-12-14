import { DADOS } from '../data/dados'
import { INVERT, TECH_ICONS } from '../data/techIcons'
import type { Tecnologia } from '../types'
import { Reveal } from './Reveal'

const allTech = DADOS.stack.flatMap((g) => g.itens)
const half = Math.ceil(allTech.length / 2)

/** Faixa infinita: a lista vai duplicada para o loop não ter emenda. */
function Pills({ list }: { list: Tecnologia[] }) {
  return [...list, ...list].map(([nome, k], i) => (
    <span className="pill" key={i}>
      <img src={TECH_ICONS[k] ?? ''} alt="" className={INVERT.includes(k) ? 'inv' : ''} loading="lazy" />
      {nome}
    </span>
  ))
}

export function About() {
  return (
    <section id="sobre-mim">
      <div className="wrap">
        <div className="about">
          <div>
            <Reveal as="p" className="eyebrow">Sobre mim</Reveal>
            <Reveal as="h2" delay={1}>{DADOS.sobreTitulo}</Reveal>
          </div>
          <div>
            <div className="about-text">
              {DADOS.sobre.map((t, i) => (
                <Reveal as="p" key={i} delay={(i + 1) as 1 | 2 | 3 | 4}>
                  {t}
                </Reveal>
              ))}
            </div>
            <Reveal delay={3} className="chips">
              {DADOS.competencias.map((t) => (
                <span className="chip" key={t}>{t}</span>
              ))}
            </Reveal>
          </div>
        </div>

        <div className="marquee" aria-hidden="true">
          <div className="track-m">
            <Pills list={allTech.slice(0, half)} />
          </div>
          <div className="track-m rev">
            <Pills list={allTech.slice(half)} />
          </div>
        </div>
      </div>
    </section>
  )
}
