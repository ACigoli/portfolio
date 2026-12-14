import { useCallback, useEffect, useRef, useState } from 'react'
import { About } from './components/About'
import { Footer, ScrollProgress, Toast, TopButton } from './components/Chrome'
import { Contact } from './components/Contact'
import { Experiences } from './components/Experiences'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { Projects } from './components/Projects'
import { SideDots, SideSocial } from './components/SideRails'
import { useScrollSpy } from './hooks/useScrollSpy'
import { SECTION_IDS } from './sections'

export default function App() {
  const active = useScrollSpy(SECTION_IDS)

  const [toast, setToast] = useState({ message: '', show: false })
  const toastTimer = useRef(0)
  const showToast = useCallback((message: string) => {
    setToast({ message, show: true })
    clearTimeout(toastTimer.current)
    toastTimer.current = window.setTimeout(() => setToast((t) => ({ ...t, show: false })), 2600)
  }, [])

  useEffect(() => {
    // Abrir com #sobre começa no topo, sem o hash na URL.
    if (location.hash === '#sobre') {
      history.replaceState(null, '', location.pathname)
      scrollTo(0, 0)
    }

    // Pausa as animações infinitas das seções fora da tela (economiza CPU).
    const reduced = matchMedia('(prefers-reduced-motion: reduce)')
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          for (const a of e.target.getAnimations({ subtree: true })) {
            if (a.effect?.getTiming().iterations !== Infinity) continue
            if (e.isIntersecting && !reduced.matches) a.play()
            else a.pause()
          }
        }
      },
      { rootMargin: '100px' },
    )
    document.querySelectorAll('section').forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  return (
    <>
      <ScrollProgress />
      <Header active={active} />
      <SideSocial />
      <SideDots active={active} />
      <Hero />
      <About />
      <Experiences />
      <Projects />
      <Contact toast={showToast} />
      <Footer />
      <TopButton />
      <Toast {...toast} />
    </>
  )
}
