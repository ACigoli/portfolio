import { useEffect, useRef, useState } from 'react'
import { DADOS } from '../data/dados'
import { cx } from '../lib/utils'

const YEAR = new Date().getFullYear()

/** Barra vermelha no topo que mostra quanto da página já foi lida. */
export function ScrollProgress() {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const update = () => {
      const h = document.documentElement
      if (ref.current) ref.current.style.width = (h.scrollTop / (h.scrollHeight - h.clientHeight)) * 100 + '%'
    }
    addEventListener('scroll', update, { passive: true })
    return () => removeEventListener('scroll', update)
  }, [])
  return <div className="progress" ref={ref} />
}

export function TopButton() {
  const [show, setShow] = useState(false)
  useEffect(() => {
    const update = () => setShow(document.documentElement.scrollTop > innerHeight * 0.6)
    addEventListener('scroll', update, { passive: true })
    return () => removeEventListener('scroll', update)
  }, [])
  return (
    <button className={cx('top-btn', show && 'show')} aria-label="Voltar ao topo" onClick={() => scrollTo({ top: 0, behavior: 'smooth' })}>
      ↑
    </button>
  )
}

export function Toast({ message, show }: { message: string; show: boolean }) {
  return <div className={cx('toast', show && 'show')}>{message}</div>
}

export function Footer() {
  return (
    <footer>
      <span>
        © {YEAR} {DADOS.nome}. Todos os direitos reservados.
      </span>
      <span>Feito com dedicação · Disponível para projetos</span>
    </footer>
  )
}
