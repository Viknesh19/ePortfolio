import { useEffect, useState } from 'react'
import { HashRouter, Route, Routes } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import { Background } from './components/layout/Background'
import { CursorGlow } from './components/layout/CursorGlow'
import { ScrollProgress } from './components/layout/ScrollProgress'
import { ScrollToTop } from './components/layout/ScrollToTop'
import { SmoothScroll } from './components/layout/SmoothScroll'
import { Navbar } from './components/layout/Navbar'
import { Footer } from './components/layout/Footer'
import { Preloader } from './components/layout/Preloader'
import { Home } from './pages/Home'
import { ProjectDetail } from './pages/ProjectDetail'

export default function App() {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 2200)
    return () => clearTimeout(t)
  }, [])

  useEffect(() => {
    document.body.style.overflow = loading ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [loading])

  return (
    <HashRouter>
      <AnimatePresence>{loading && <Preloader key="preloader" />}</AnimatePresence>
      <SmoothScroll />
      <Background />
      <CursorGlow />
      <ScrollProgress />
      <ScrollToTop />
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/projects/:id" element={<ProjectDetail />} />
        <Route path="*" element={<Home />} />
      </Routes>
      <Footer />
    </HashRouter>
  )
}
