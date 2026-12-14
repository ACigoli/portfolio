import { useCallback, type RefCallback } from 'react'

/**
 * Motor de movimento do site: inclinação 3D da foto e dos cards e efeito
 * "magnético" nos botões, seguindo o ponteiro com suavização.
 * Escreve só variáveis CSS (--rx, --ry, --px, …) que o globals.css consome.
 */
export type TiltKind = 'photo' | 'tilt' | 'magnetic'

interface TiltState {
  el: HTMLElement
  kind: TiltKind
  x: number
  y: number
  tx: number
  ty: number
  rect: DOMRect | null
}

const states = new Set<TiltState>()
const active = new Set<TiltState>()
let frame = 0
let last = 0
let globalsBound = false

const reduced = () => matchMedia('(prefers-reduced-motion: reduce)')
const fine = () => matchMedia('(hover:hover) and (pointer:fine)')
const clamp = (v: number) => Math.max(-1, Math.min(1, v))

function paint({ el, kind, x, y }: TiltState) {
  const isPhoto = kind === 'photo'
  const magnetic = kind === 'magnetic'
  const a = isPhoto ? 9 : magnetic ? 0 : 5
  const s = el.style
  s.setProperty('--rx', (-y * a).toFixed(2) + 'deg')
  s.setProperty('--ry', (x * a).toFixed(2) + 'deg')
  s.setProperty('--px', (x * (isPhoto ? 15 : magnetic ? 4 : 5)).toFixed(2) + 'px')
  s.setProperty('--py', (y * (isPhoto ? 12 : magnetic ? 3 : 5)).toFixed(2) + 'px')
  s.setProperty('--bx', (-x * 8).toFixed(2) + 'px')
  s.setProperty('--by', (-y * 6).toFixed(2) + 'px')
  s.setProperty('--br', (-x * 7).toFixed(2) + 'deg')
  if (isPhoto) {
    s.setProperty('--lx', 50 + x * 50 + '%')
    s.setProperty('--ly', 50 + y * 50 + '%')
  }
}

function tick(t: number) {
  frame = 0
  const k = 1 - Math.exp(-Math.min(50, t - (last || t - 16)) / 85)
  last = t
  for (const o of active) {
    o.x += (o.tx - o.x) * k
    o.y += (o.ty - o.y) * k
    if (Math.abs(o.x - o.tx) + Math.abs(o.y - o.ty) < 0.002) {
      o.x = o.tx
      o.y = o.ty
      active.delete(o)
    }
    paint(o)
  }
  if (active.size) frame = requestAnimationFrame(tick)
  else last = 0
}

function wake(o: TiltState) {
  active.add(o)
  if (!frame) frame = requestAnimationFrame(tick)
}

function resetAll() {
  if (frame) cancelAnimationFrame(frame)
  frame = 0
  last = 0
  active.clear()
  for (const o of states) {
    o.x = o.y = o.tx = o.ty = 0
    o.rect = null
    o.el.classList.remove('motion-active')
    paint(o)
  }
}

function bindGlobals() {
  if (globalsBound) return
  globalsBound = true
  reduced().addEventListener('change', resetAll)
  fine().addEventListener('change', resetAll)
  addEventListener('blur', resetAll)
  addEventListener('resize', resetAll, { passive: true })
}

function attach(el: HTMLElement, kind: TiltKind) {
  bindGlobals()
  const o: TiltState = { el, kind, x: 0, y: 0, tx: 0, ty: 0, rect: null }
  states.add(o)
  const off = () => reduced().matches || !fine().matches

  const enter = () => {
    if (off()) return
    o.rect = el.getBoundingClientRect()
    el.classList.add('motion-active')
  }
  const move = (e: PointerEvent) => {
    if (off()) return
    const r = o.rect || el.getBoundingClientRect()
    o.tx = clamp(((e.clientX - r.left) / Math.max(1, r.width)) * 2 - 1)
    o.ty = clamp(((e.clientY - r.top) / Math.max(1, r.height)) * 2 - 1)
    wake(o)
  }
  const reset = () => {
    o.tx = o.ty = 0
    o.rect = null
    el.classList.remove('motion-active')
    wake(o)
  }

  el.addEventListener('pointerenter', enter)
  el.addEventListener('pointermove', move)
  el.addEventListener('pointerleave', reset)
  el.addEventListener('pointercancel', reset)
  return () => {
    el.removeEventListener('pointerenter', enter)
    el.removeEventListener('pointermove', move)
    el.removeEventListener('pointerleave', reset)
    el.removeEventListener('pointercancel', reset)
    states.delete(o)
    active.delete(o)
  }
}

export function useTilt<T extends HTMLElement>(kind: TiltKind = 'tilt'): RefCallback<T> {
  return useCallback((el: T | null) => (el ? attach(el, kind) : undefined), [kind])
}
