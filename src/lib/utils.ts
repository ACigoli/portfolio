import type { RefCallback } from 'react'

export const cx = (...parts: (string | false | null | undefined)[]) => parts.filter(Boolean).join(' ')

export const pad2 = (n: number) => String(n).padStart(2, '0')

/** Une vários callback refs (cada um pode devolver sua função de limpeza). */
export function mergeRefs<T>(...refs: (RefCallback<T> | undefined)[]): RefCallback<T> {
  return (el) => {
    const cleanups = refs.map((r) => r?.(el))
    return () =>
      cleanups.forEach((c, i) => {
        if (typeof c === 'function') c()
        else refs[i]?.(null)
      })
  }
}

/** "Início" e o logo voltam ao topo da página (posição inicial), sem deixar #sobre na URL. */
export function scrollToTop() {
  history.replaceState(null, '', location.pathname)
  scrollTo({ top: 0, behavior: 'smooth' })
}

const decoded = new Map<string, Promise<void>>()

/**
 * Decodifica a imagem antes de ela aparecer. Sem isso, a primeira abertura do modal
 * decodifica o JPEG no meio da animação e trava a tela por centenas de milissegundos.
 */
export function preDecode(src: string | undefined): Promise<void> {
  if (!src) return Promise.resolve()
  let p = decoded.get(src)
  if (!p) {
    const img = new Image()
    img.src = src
    p = img.decode().catch(() => {})
    decoded.set(src, p)
  }
  return p
}
