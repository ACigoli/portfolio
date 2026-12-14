import { useMemo, useState } from 'react'
import foto from '../assets/foto.jpg'
import { DADOS } from '../data/dados'
import { useInView } from '../hooks/useInView'
import { useTilt } from '../hooks/useTilt'
import { useTyped } from '../hooks/useTyped'
import { cx, mergeRefs } from '../lib/utils'
import { Reveal } from './Reveal'

export function Hero() {
  const typed = useTyped(DADOS.cargos)
  const [noImg, setNoImg] = useState(false)
  const [revealRef, photoIn] = useInView<HTMLDivElement>()
  const tiltRef = useTilt<HTMLDivElement>('photo')
  const photoRef = useMemo(() => mergeRefs(revealRef, tiltRef), [revealRef, tiltRef])
  const moreRef = useTilt<HTMLAnchorElement>('magnetic')
  const cvRef = useTilt<HTMLAnchorElement>('magnetic')

  return (
    <section id="sobre">
      <div className="wrap hero">
        <div>
          <Reveal as="p" delay={1} className="hello">Olá, eu sou</Reveal>
          <Reveal as="h1" delay={2}>
            <span id="hero-name">{DADOS.nome}</span>
            <span className="dot">.</span>
          </Reveal>
          <Reveal as="p" delay={3} className="role">
            <span className="typed">{typed}</span>
          </Reveal>
          <Reveal as="p" delay={3} className="bio">{DADOS.bio}</Reveal>
          <Reveal delay={4} style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            <a href="#sobre-mim" className="btn" ref={moreRef}>
              Saber mais <span className="arrow">↓</span>
            </a>
            <a href="/Curriculo_Alexsandro_Cigoli.pdf" download="Curriculo_Alexsandro_Cigoli.pdf" className="btn ghost" ref={cvRef}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 3v13m0 0-5-5m5 5 5-5M4 21h16" />
              </svg>
              Baixar CV
            </a>
          </Reveal>
        </div>
        <div className={cx('photo reveal d2', photoIn && 'in', noImg && 'no-img')} ref={photoRef}>
          <img
            src={foto}
            alt={`Foto de ${DADOS.nome}`}
            onError={() => setNoImg(true)}
            onLoad={(e) => !e.currentTarget.naturalWidth && setNoImg(true)}
          />
          <div className="fallback">
            <b>{DADOS.iniciais}</b>
            Adicione sua foto em
            <br />
            <strong style={{ color: '#fff' }}>src/assets/foto.jpg</strong>
          </div>
          <span className="motion-light" aria-hidden="true" />
        </div>
      </div>
      <div className="scroll-hint">Role</div>
    </section>
  )
}
