import { DADOS } from '../data/dados'
import { cx, pad2, scrollToTop } from '../lib/utils'
import { SECTIONS } from '../sections'
import type { Rede } from '../types'
import { SOCIAL_ICONS } from './icons'

export function SideSocial() {
  return (
    <aside className="side-social">
      {(Object.entries(DADOS.redes) as [Rede, string][]).map(([k, u]) => (
        <a key={k} href={u} target="_blank" rel="noopener" aria-label={k} title={k}>
          {SOCIAL_ICONS[k]}
        </a>
      ))}
    </aside>
  )
}

export function SideDots({ active }: { active: string }) {
  const idx = Math.max(0, SECTIONS.findIndex((s) => s.id === active))
  return (
    <aside className="side-dots">
      <div className="count">
        <span>{pad2(idx + 1)}</span>
        <small> / {pad2(SECTIONS.length)}</small>
      </div>
      {SECTIONS.map((s) => (
        <button
          key={s.id}
          aria-label={s.id}
          className={cx(active === s.id && 'active')}
          onClick={() => (s.id === 'sobre' ? scrollToTop() : document.getElementById(s.id)?.scrollIntoView({ behavior: 'smooth' }))}
        />
      ))}
    </aside>
  )
}
