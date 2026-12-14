import { useState, type MouseEvent } from 'react'
import logo from '../assets/logo.png'
import { DADOS } from '../data/dados'
import { useTilt } from '../hooks/useTilt'
import { cx, scrollToTop } from '../lib/utils'
import { SECTIONS } from '../sections'

interface Props {
  active: string
}

export function Header({ active }: Props) {
  const [open, setOpen] = useState(false)
  const ctaRef = useTilt<HTMLAnchorElement>('magnetic')

  const goTop = (e: MouseEvent) => {
    e.preventDefault()
    scrollToTop()
  }

  return (
    <header>
      <nav className="nav">
        <div className="brand">
          <a href="#sobre" className="logo" aria-label="Início" onClick={goTop}>
            <img src={logo} alt="Logo AC" />
          </a>
          <span className="brand-sep" />
          <div className="brand-txt">
            <strong>
              {DADOS.nome}
              <i>.</i>
            </strong>
            <div className="brand-meta">
              <span>{DADOS.profissao}</span>
            </div>
          </div>
        </div>
        <div className="right">
          <ul className={cx('links', open && 'open')}>
            {SECTIONS.map((s) => (
              <li key={s.id}>
                <a
                  href={`#${s.id}`}
                  className={cx(active === s.id && 'active')}
                  onClick={(e) => {
                    setOpen(false)
                    if (s.id === 'sobre') goTop(e)
                  }}
                >
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
          <a href="#contato" className="cta" ref={ctaRef}>
            <span className="plus">+</span>Fale comigo agora<span className="tip">Disponível para projetos</span>
          </a>
          <button className={cx('burger', open && 'open')} aria-label="Abrir menu" onClick={() => setOpen((v) => !v)}>
            <span />
            <span />
            <span />
          </button>
        </div>
      </nav>
    </header>
  )
}
