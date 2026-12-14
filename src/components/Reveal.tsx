import type { ComponentPropsWithoutRef, ElementType } from 'react'
import { useInView } from '../hooks/useInView'
import { cx } from '../lib/utils'

type RevealTag = 'div' | 'p' | 'h1' | 'h2' | 'form'

type RevealProps<T extends RevealTag> = {
  as?: T
  /** Atraso da entrada: d1 = .1s … d4 = .4s */
  delay?: 1 | 2 | 3 | 4
} & ComponentPropsWithoutRef<T>

/** Elemento que entra com fade + subida quando aparece na tela. */
export function Reveal<T extends RevealTag = 'div'>({ as, delay, className, ...rest }: RevealProps<T>) {
  const [ref, inView] = useInView<HTMLElement>()
  const Tag = (as ?? 'div') as ElementType
  return <Tag ref={ref} className={cx('reveal', delay && `d${delay}`, className, inView && 'in')} {...rest} />
}
