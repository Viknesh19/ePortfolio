import { useEffect, useState } from 'react'
import { HashRouter, Route, Routes } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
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
import { scrollBus, bindPointer } from './lib/scrollBus'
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
        scrollBus.boost = scrollBus.boost > 0 ? 0 : 1
        window.dispatchEvent(new CustomEvent('vk:overdrive'))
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
          initial={{ opacity: 0, y: 20, x: '-50%', scale: 0.95 }}
          animate={{ opacity: 1, y: 0, x: '-50%', scale: 1 }}
          exit={{ opacity: 0, y: 10, x: '-50%' }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="fixed bottom-8 left-1/2 z-overlay"
          role="status"
        >
          <div className="holo-panel flex items-center gap-2.5 px-5 py-3 font-mono text-[0.75rem] tracking-[0.15em]">
            <Zap size={15} className={on ? 'text-hot' : 'text-muted'} />
            <span className={on ? 'text-hot' : 'text-ink'}>
              OVERDRIVE {on ? 'ENGAGED' : 'DISENGAGED'}
            </span>
          </div>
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
      className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-preloader focus:rounded-lg focus:border focus:border-brand/60 focus:bg-bg focus:px-4 focus:py-2 focus:font-mono focus:text-sm focus:text-ink"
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
    <HashRouter>
      <SkipLink />
      <AnimatePresence>{loading && <Preloader key="preloader" />}</AnimatePresence>

      {/* the persistent 3D world + atmosphere */}
      <SceneLazy />
      <div aria-hidden className="vignette pointer-events-none fixed inset-0 z-canvas" />
      <div aria-hidden className="noise pointer-events-none fixed inset-0 z-canvas opacity-[0.05]" />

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
  )
}
