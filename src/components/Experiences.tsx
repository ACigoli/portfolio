import { useEffect, useRef } from 'react'
import { DADOS } from '../data/dados'
import { useInView } from '../hooks/useInView'
import { useTilt } from '../hooks/useTilt'
import { cx } from '../lib/utils'
import type { Experiencia } from '../types'
import { KIND_ICONS } from './icons'
import { Reveal } from './Reveal'

function TimelineItem({ x, right }: { x: Experiencia; right: boolean }) {
  const [ref, inView] = useInView<HTMLDivElement>(0.25)
  const cardRef = useTilt<HTMLDivElement>()
  const ano = (x.periodo.match(/\d{4}/g) ?? ['']).pop()

  return (
    <div ref={ref} className={cx('tl-item', right && 'r', inView && 'in')}>
      <span className="tl-dot" />
      <div className="tl-card" ref={cardRef}>
        <div className="tl-top">
          <span className="tl-when">{x.periodo}</span>
          <span className="tl-kind">
            {KIND_ICONS[x.tipo]}
            {x.tipo}
          </span>
        </div>
        <h3>{x.cargo}</h3>
        <p className="co">{x.empresa}</p>
        <p>{x.resumo}</p>
        <ul>
          {x.itens.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      </div>
      <div className="tl-side">{ano}</div>
    </div>
  )
}

export function Experiences() {
  const timelineRef = useRef<HTMLDivElement>(null)
  const fillRef = useRef<HTMLDivElement>(null)

  // A linha vermelha da trajetória enche conforme a página rola.
  useEffect(() => {
    const update = () => {
      const t = timelineRef.current?.getBoundingClientRect()
      if (!t || !fillRef.current) return
      const p = Math.max(0, Math.min(1, (innerHeight * 0.6 - t.top) / t.height))
      fillRef.current.style.height = p * 100 + '%'
    }
    update()
    addEventListener('scroll', update, { passive: true })
    return () => removeEventListener('scroll', update)
  }, [])

  return (
    <section id="experiencias">
      <div className="wrap">
        <Reveal as="p" className="eyebrow">Trajetória</Reveal>
        <Reveal as="h2" delay={1} className="title" style={{ marginBottom: 50 }}>
          Experiências
        </Reveal>
        <div className="timeline" ref={timelineRef}>
          <div className="tl-line">
            <div className="tl-fill" ref={fillRef} />
          </div>
          {DADOS.experiencias.map((x, i) => (
            <TimelineItem key={x.cargo} x={x} right={i % 2 === 1} />
          ))}
        </div>
      </div>
    </section>
  )
}
