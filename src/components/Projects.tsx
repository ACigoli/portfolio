import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { createPortal, flushSync } from 'react-dom'
import { DADOS } from '../data/dados'
import { useMediaQuery } from '../hooks/useMediaQuery'
import { cx, pad2, preDecode } from '../lib/utils'
import { ProjectCard } from './ProjectCard'
import { ProjectModal } from './ProjectModal'
import { Reveal } from './Reveal'

const CATEGORIAS = ['Todos', ...new Set(DADOS.projetos.flatMap((p) => p.categorias))]
const HERO = 'project-hero'

/** Roda a troca de tela com View Transition (a capa "voa" do card para o modal). */
function withViewTransition(update: () => void, done: () => void) {
  if (!document.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) {
    update()
    done()
    return
  }
  document
    .startViewTransition(update)
    .finished.catch(() => {})
    .finally(done)
}

export function Projects() {
  const [filter, setFilter] = useState('Todos')
  const mobile = useMediaQuery('(max-width:600px)')
  const tablet = useMediaQuery('(max-width:860px)')
  const perPage = mobile ? 1 : tablet ? 2 : 3

  // Página atual do carrossel; "instant" troca sem deslizar (filtro ou largura mudou).
  const [view, setView] = useState({ page: 0, instant: true })
  const [sliding, setSliding] = useState(false)
  const [revealed, setRevealed] = useState<ReadonlySet<number>>(new Set())

  const pages = useMemo(() => {
    const list = DADOS.projetos.map((_, i) => i).filter((i) => filter === 'Todos' || DADOS.projetos[i].categorias.includes(filter))
    const out: number[][] = []
    for (let i = 0; i < list.length; i += perPage) out.push(list.slice(i, i + perPage))
    return out
  }, [filter, perPage])
  const total = Math.max(1, pages.length)

  const [layout, setLayout] = useState({ filter, perPage })
  if (layout.filter !== filter || layout.perPage !== perPage) {
    setLayout({ filter, perPage })
    setView({ page: 0, instant: true })
  }

  const gridRef = useRef<HTMLDivElement>(null)
  const giantRef = useRef<HTMLDivElement>(null)
  const sectionRef = useRef<HTMLElement>(null)

  useLayoutEffect(() => {
    const g = gridRef.current
    if (!g) return
    const transform = `translate3d(${-100 * view.page}%,0,0)`
    if (view.instant) {
      g.style.transition = 'none'
      g.style.transform = transform
      g.getBoundingClientRect()
      g.style.transition = ''
      return
    }
    g.style.transform = transform
    setSliding(true)
    const t = setTimeout(() => setSliding(false), 700)
    return () => clearTimeout(t)
  }, [view, pages])

  // Os cards da página mostrada ficam visíveis (sem esperar a animação de entrada).
  const current = pages[view.page]
  useEffect(() => {
    if (!current) return
    setRevealed((prev) => (current.every((i) => prev.has(i)) ? prev : new Set([...prev, ...current])))
  }, [current])

  const onReveal = useCallback((i: number) => setRevealed((prev) => (prev.has(i) ? prev : new Set(prev).add(i))), [])

  const go = (n: number) => setView({ page: Math.max(0, Math.min(total - 1, n)), instant: false })

  // Deslizar o dedo troca de página no celular.
  const swipe = useRef<[number, number] | null>(null)

  // O texto gigante "01 02 11" anda conforme a rolagem.
  useEffect(() => {
    const update = () => {
      const r = sectionRef.current?.getBoundingClientRect()
      if (r && giantRef.current) giantRef.current.style.transform = `rotate(-14deg) translateX(${r.top * 0.15}px)`
    }
    addEventListener('scroll', update, { passive: true })
    return () => removeEventListener('scroll', update)
  }, [])

  /* ---------- Modal ---------- */
  const [modal, setModal] = useState({ index: 0, open: false, shot: 0 })
  const thumbs = useRef(new Map<number, HTMLDivElement>())
  const modalThumb = useRef<HTMLDivElement>(null)
  const closeBtn = useRef<HTMLButtonElement>(null)
  const busy = useRef(false)
  const source = useRef<HTMLDivElement | null>(null)

  const clearNames = () => {
    busy.current = false
    if (source.current) source.current.style.viewTransitionName = ''
    if (modalThumb.current) modalThumb.current.style.viewTransitionName = ''
  }

  const openModal = (i: number) => {
    if (busy.current || modal.open) return
    busy.current = true
    const shots = DADOS.projetos[i].previews ?? []
    // Espera a imagem ficar pronta (no máximo 400 ms) para a animação não engasgar.
    Promise.race([preDecode(shots[0]), new Promise((r) => setTimeout(r, 400))]).then(() => {
      preDecode(shots[1])
      start(i)
    })
  }

  const start = (i: number) => {
    const src = thumbs.current.get(i) ?? null
    source.current = src
    if (src) src.style.viewTransitionName = HERO
    withViewTransition(() => {
      if (src) src.style.viewTransitionName = ''
      flushSync(() => setModal({ index: i, open: true, shot: 0 }))
      if (modalThumb.current) modalThumb.current.style.viewTransitionName = HERO
    }, () => {
      clearNames()
      // Foco só depois da animação: no meio dela, força recálculo de layout e engasga.
      closeBtn.current?.focus({ preventScroll: true })
    })
  }

  const closeModal = useCallback(() => {
    if (busy.current || !modal.open) return
    busy.current = true
    if (modalThumb.current) modalThumb.current.style.viewTransitionName = HERO
    withViewTransition(() => {
      if (modalThumb.current) modalThumb.current.style.viewTransitionName = ''
      flushSync(() => setModal((m) => ({ ...m, open: false })))
      if (source.current) source.current.style.viewTransitionName = HERO
    }, () => {
      clearNames()
      source.current?.closest<HTMLElement>('.card')?.focus({ preventScroll: true })
    })
  }, [modal.open])

  useEffect(() => {
    if (!modal.open) return
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && closeModal()
    addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      removeEventListener('keydown', onKey)
    }
  }, [modal.open, closeModal])

  return (
    <section id="projetos" ref={sectionRef}>
      <div className="giant" aria-hidden="true" ref={giantRef}>
        01 02 11
      </div>
      <div className="wrap" style={{ position: 'relative' }}>
        <div className="proj-head">
          <div>
            <Reveal as="p" className="eyebrow">Trabalhos selecionados</Reveal>
            <Reveal as="h2" delay={1}>Projetos</Reveal>
          </div>
          <Reveal delay={2} className="tabs" style={{ margin: 0 }}>
            {CATEGORIAS.map((c) => (
              <button key={c} className={cx('tab', c === filter && 'active')} onClick={() => setFilter(c)}>
                {c}
              </button>
            ))}
          </Reveal>
        </div>

        <div
          id="project-viewport"
          aria-label="Carrossel de projetos"
          onTouchStart={(e) => (swipe.current = [e.touches[0].clientX, e.touches[0].clientY])}
          onTouchEnd={(e) => {
            if (!swipe.current) return
            const dx = e.changedTouches[0].clientX - swipe.current[0]
            const dy = e.changedTouches[0].clientY - swipe.current[1]
            swipe.current = null
            if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.4) go(view.page + (dx < 0 ? 1 : -1))
          }}
          onTouchCancel={() => (swipe.current = null)}
        >
          <div className={cx('grid', sliding && 'is-sliding')} id="grid" ref={gridRef}>
            {pages.map((ids, n) => (
              <div className="project-page" key={n} inert={n !== view.page} aria-hidden={n !== view.page}>
                {ids.map((i) => (
                  <ProjectCard
                    key={i}
                    p={DADOS.projetos[i]}
                    i={i}
                    revealed={revealed.has(i)}
                    onReveal={onReveal}
                    onOpen={openModal}
                    thumbRef={(el) => {
                      if (el) thumbs.current.set(i, el)
                      else thumbs.current.delete(i)
                    }}
                  />
                ))}
              </div>
            ))}
          </div>
        </div>
        <div className="project-nav" aria-label="Paginação dos projetos" hidden={total <= 1}>
          <button type="button" aria-label="Projetos anteriores" disabled={view.page === 0} onClick={() => go(view.page - 1)}>
            ←
          </button>
          <output aria-live="polite">
            {pad2(view.page + 1)} / {pad2(total)}
          </output>
          <button type="button" aria-label="Próximos projetos" disabled={view.page >= total - 1} onClick={() => go(view.page + 1)}>
            →
          </button>
        </div>
      </div>

      {createPortal(
        <ProjectModal
        index={modal.index}
        open={modal.open}
        shot={modal.shot}
        onShot={(shot) => {
          const shots = DADOS.projetos[modal.index].previews ?? []
          preDecode(shots[shot + 1])
          preDecode(shots[shot]).then(() => setModal((m) => ({ ...m, shot })))
        }}
        onClose={closeModal}
        thumbRef={modalThumb}
        closeRef={closeBtn}
        />,
        document.body,
      )}
    </section>
  )
}
