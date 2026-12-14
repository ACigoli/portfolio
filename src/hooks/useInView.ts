import { useEffect, useState, type RefCallback } from 'react'

/**
 * Marca o elemento como visível na primeira vez que ele entra na tela
 * (depois disso para de observar), como o `.reveal → .in` do site original.
 */
export function useInView<T extends Element>(threshold = 0.15): [RefCallback<T>, boolean] {
  const [el, setEl] = useState<T | null>(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    if (!el || inView) return
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setInView(true)
          io.disconnect()
        }
      },
      { threshold },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [el, inView, threshold])

  return [setEl, inView]
}
