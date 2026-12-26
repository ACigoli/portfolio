import type { CSSProperties, Ref } from 'react'
import { DADOS } from '../data/dados'
import { cx } from '../lib/utils'
import { ProjectArt } from './ProjectArt'

interface Props {
  index: number
  open: boolean
  shot: number
  onShot: (n: number) => void
  onClose: () => void
  thumbRef: Ref<HTMLDivElement>
  closeRef: Ref<HTMLButtonElement>
}

/** Cada bloco do conteúdo entra em sequência (--order). */
const order = (n: number) => ({ '--order': n }) as CSSProperties

export function ProjectModal({ index, open, shot, onShot, onClose, thumbRef, closeRef }: Props) {
  const p = DADOS.projetos[index]
  const shots = p.previews ?? []

  return (
    <div
      id="modal"
      className={cx('modal', open && 'open showcase-open')}
      role="dialog"
      aria-modal="true"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="modal-box">
        <button className="close" aria-label="Fechar" ref={closeRef} onClick={onClose}>
          ×
        </button>
        <div className="thumb" id="m-thumb" ref={thumbRef}>
          <ProjectArt p={p} i={index} />
          {shots.length > 0 && <img className="preview-shot" src={shots[shot]} alt={`Mockup demonstrativo de ${p.titulo}`} />}
        </div>
        <div className="shot-nav" hidden={shots.length < 2}>
          <button type="button" aria-label="Imagem anterior" disabled={shot === 0} onClick={() => onShot(shot - 1)}>
            ←
          </button>
          <span aria-live="polite">
            {shot + 1} / {shots.length}
          </span>
          <button type="button" aria-label="Próxima imagem" disabled={shot >= shots.length - 1} onClick={() => onShot(shot + 1)}>
            →
          </button>
        </div>
        <div className="modal-content">
          <small
            style={{ ...order(0), fontSize: 10, letterSpacing: 2, textTransform: 'uppercase', color: 'var(--red)', fontWeight: 600 }}
          >
            {p.categorias.join(' · ')}
          </small>
          <h3 style={order(1)}>{p.titulo}</h3>
          <span className="modal-label" style={order(2)}>O problema</span>
          <p style={order(2)}>{p.problema}</p>
          <span className="modal-label" style={order(3)}>A solução</span>
          <p style={order(3)}>{p.descricao}</p>
          <span className="modal-label" style={order(4)}>Tecnologias</span>
          <div className="chips" style={{ ...order(4), marginTop: 0 }}>
            {p.tags.map((t) => (
              <span className="chip" key={t}>{t}</span>
            ))}
          </div>
          <div className="modal-actions" style={order(5)}>
            {p.demo && (
              <a className="btn" href={p.demo} target="_blank" rel="noopener">
                Ver online →
              </a>
            )}
            {p.app && (
              <a className="btn ghost" href={p.app} target="_blank" rel="noopener">
                Baixar app Android
              </a>
            )}
            {p.codigo && (
              <a className="btn ghost" href={p.codigo} target="_blank" rel="noopener">
                Código-fonte
              </a>
            )}
            {!p.demo && !p.codigo && (
              <span style={{ fontSize: 12, color: 'var(--muted)' }}>
                Código privado ·{' '}
                <a href="#contato" style={{ color: '#fff', textDecoration: 'underline' }} onClick={onClose}>
                  peça uma demonstração
                </a>
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
