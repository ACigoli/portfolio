import { useEffect, useState } from 'react'

/** Efeito de digitação que alterna entre as palavras, apagando e reescrevendo. */
export function useTyped(words: string[]) {
  const [text, setText] = useState('')

  useEffect(() => {
    let i = 0
    let j = 0
    let del = false
    let timer = 0
    const tick = () => {
      const w = words[i]
      setText(w.slice(0, j))
      if (!del && j < w.length) {
        j++
        timer = window.setTimeout(tick, 80)
      } else if (!del) {
        del = true
        timer = window.setTimeout(tick, 1600)
      } else if (j > 0) {
        j--
        timer = window.setTimeout(tick, 40)
      } else {
        del = false
        i = (i + 1) % words.length
        timer = window.setTimeout(tick, 300)
      }
    }
    tick()
    return () => clearTimeout(timer)
  }, [words])

  return text
}
