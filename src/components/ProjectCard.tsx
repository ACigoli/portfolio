import { useEffect, useMemo } from 'react'
import { useInView } from '../hooks/useInView'
import { useTilt } from '../hooks/useTilt'
import { cx, mergeRefs, preDecode } from '../lib/utils'
import type { Projeto } from '../types'
import { OpenArrow } from './icons'
import { ProjectArt } from './ProjectArt'

interface Props {
  p: Projeto
  i: number
  /** Já apareceu (página visitada no carrossel ou entrou na tela). */
  revealed: boolean
  onReveal: (i: number) => void
  onOpen: (i: number) => void
  thumbRef: (el: HTMLDivElement | null) => void
}

export function ProjectCard({ p, i, revealed, onReveal, onOpen, thumbRef }: Props) {
  const [viewRef, inView] = useInView<HTMLElement>()
  const tiltRef = useTilt<HTMLElement>()
  const ref = useMemo(() => mergeRefs(viewRef, tiltRef), [viewRef, tiltRef])
  const cover = p.previews?.[0]

  useEffect(() => {
    if (inView) onReveal(i)
  }, [inView, i, onReveal])

  return (
    <article
      ref={ref}
      className={cx('card reveal', `d${(i % 3) + 1}`, (revealed || inView) && 'in')}
      tabIndex={0}
      onClick={() => onOpen(i)}
      onPointerEnter={() => preDecode(cover)}
      onFocus={() => preDecode(cover)}
      onKeyDown={(e) => e.key === 'Enter' && onOpen(i)}
    >
      <div className="thumb" ref={thumbRef}>
        <ProjectArt p={p} i={i} />
        {cover && <img className="preview-shot" src={cover} alt={`Mockup demonstrativo de ${p.titulo}`} />}
        <span className="open">
          <OpenArrow />
        </span>
        {cover && <span className="demo-label">PRÉVIA ILUSTRATIVA</span>}
      </div>
      <div className="card-body">
        <small>{p.categorias.join(' · ')}</small>
        <h3>{p.titulo}</h3>
        <p>{p.problema}</p>
      </div>
    </article>
  )
}
