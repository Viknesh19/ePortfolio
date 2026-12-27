import { useEffect, useState } from 'react'
import { HashRouter, Route, Routes } from 'react-router-dom'
import { AnimatePresence, MotionConfig, motion } from 'framer-motion'
import { Zap } from 'lucide-react'
import { SceneLazy } from './components/three/SceneLazy'
import { Cursor } from './components/layout/Cursor'
import { ScrollProgress } from './components/layout/ScrollProgress'
import { ScrollToTop } from './components/layout/ScrollToTop'
import { SmoothScroll } from './components/layout/SmoothScroll'
import { Navbar } from './components/layout/Navbar'
import { CommandPalette } from './components/layout/CommandPalette'
import { Footer } from './components/layout/Footer'
import { Preloader } from './components/layout/Preloader'
import { Home } from './pages/Home'
import { ProjectDetail } from './pages/ProjectDetail'
import { scrollBus, bindPointer, toggleOverdrive } from './lib/scrollBus'
import { boot, BOOT_MS, markBooted } from './lib/boot'

const KONAMI = [
  'ArrowUp',
  'ArrowUp',
  'ArrowDown',
  'ArrowDown',
  'ArrowLeft',
  'ArrowRight',
  'ArrowLeft',
  'ArrowRight',
  'b',
  'a',
]

function useKonamiOverdrive() {
  useEffect(() => {
    let pos = 0
    const onKey = (e: KeyboardEvent) => {
      const key = e.key.length === 1 ? e.key.toLowerCase() : e.key
      pos = key === KONAMI[pos] ? pos + 1 : key === KONAMI[0] ? 1 : 0
      if (pos === KONAMI.length) {
        pos = 0
        toggleOverdrive()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])
}

function OverdriveToast() {
  const [show, setShow] = useState(false)
  const [on, setOn] = useState(false)

  useEffect(() => {
    let t = 0
    const onOverdrive = () => {
      setOn(scrollBus.boost > 0)
      setShow(true)
      window.clearTimeout(t)
      t = window.setTimeout(() => setShow(false), 2600)
    }
    window.addEventListener('vk:overdrive', onOverdrive)
    return () => {
      window.removeEventListener('vk:overdrive', onOverdrive)
      window.clearTimeout(t)
    }
  }, [])

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0, y: 16, x: '-50%' }}
          animate={{ opacity: 1, y: 0, x: '-50%' }}
          exit={{ opacity: 0, x: '-50%', transition: { duration: 0.15 } }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="fixed bottom-8 left-1/2 z-overlay"
          role="status"
        >
          <p className="glass flex items-center gap-4 px-6 py-4 font-display font-medium text-ink">
            <Zap size={20} className={on ? 'text-brand' : 'text-muted'} />
            Overdrive {on ? 'on' : 'off'}
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

// First tab stop: lets keyboard and screen-reader users bypass the nav (HashRouter owns `#`,
// so this focuses <main> directly instead of relying on a fragment link).
function SkipLink() {
  return (
    <a
      href="#main"
      onClick={(e) => {
        e.preventDefault()
        const main = document.getElementById('main')
        main?.focus()
        main?.scrollIntoView()
      }}
      className="btn btn-primary !fixed left-4 top-4 z-preloader -translate-y-24 focus:translate-y-0"
    >
      Skip to content
    </a>
  )
}

export default function App() {
  const [loading, setLoading] = useState(!boot.done)
  useKonamiOverdrive()

  useEffect(() => {
    if (!loading) return
    const t = setTimeout(() => {
      markBooted()
      setLoading(false)
    }, BOOT_MS)
    return () => clearTimeout(t)
  }, [loading])

  useEffect(() => {
    document.body.style.overflow = loading ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [loading])

  useEffect(() => bindPointer(), [])

  return (
    // reducedMotion="user": moves and scales are skipped for people who ask for less motion, fades stay
    <MotionConfig reducedMotion="user">
      {/* plain state updates: MorphLink has to see the new page as soon as it navigates */}
      <HashRouter useTransitions={false}>
        <SkipLink />
        <AnimatePresence>{loading && <Preloader key="preloader" />}</AnimatePresence>

        {/* the persistent 3D world */}
        <SceneLazy />

        <SmoothScroll />
        <Cursor />
        <ScrollProgress />
        <ScrollToTop />
        <Navbar />
        <CommandPalette />
        <OverdriveToast />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/projects/:id" element={<ProjectDetail />} />
          <Route path="*" element={<Home />} />
        </Routes>
        <Footer />
      </HashRouter>
    </MotionConfig>
  )
}
