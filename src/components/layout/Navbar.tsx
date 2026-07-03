import { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { navLinks } from '../../data/profile'
import { ThemeToggle } from './ThemeToggle'

export function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('home')
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const onHome = pathname === '/'

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!onHome) return
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id)
        })
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    navLinks.forEach((l) => {
      const el = document.getElementById(l.id)
      if (el) obs.observe(el)
    })
    return () => obs.disconnect()
  }, [onHome])

  const scrollToId = (id: string) => {
    const el = document.getElementById(id)
    if (!el) return
    const lenis = window.__lenis
    if (lenis) lenis.scrollTo(el, { offset: -80 })
    else el.scrollIntoView({ behavior: 'smooth' })
  }

  const go = (id: string) => {
    setOpen(false)
    if (!onHome) {
      navigate('/')
      window.setTimeout(() => scrollToId(id), 160)
    } else {
      scrollToId(id)
    }
  }

  return (
    <header className="fixed inset-x-0 top-0 z-50 pt-3 sm:pt-4">
      <nav className="container-x">
        <div
          className={`flex items-center justify-between gap-3 rounded-2xl border px-3 py-2.5 transition-all duration-300 ${
            scrolled || !onHome ? 'panel' : 'border-transparent'
          }`}
        >
          <button onClick={() => go('home')} className="flex items-center gap-2" aria-label="Home - Viknesh">
            <span
              className="grid h-9 w-9 place-items-center rounded-xl font-display text-[0.95rem] font-semibold text-[hsl(220_45%_7%)]"
              style={{ background: 'linear-gradient(135deg, hsl(var(--brand)), hsl(var(--accent)))' }}
            >
              VK
            </span>
          </button>

          <ul className="hidden items-center gap-1 lg:flex">
            {navLinks.map((l) => (
              <li key={l.id}>
                <button
                  onClick={() => go(l.id)}
                  className={`relative rounded-lg px-3 py-2 text-sm transition-colors ${
                    onHome && active === l.id ? 'text-brand' : 'text-ink/75 hover:text-ink'
                  }`}
                >
                  {l.label}
                  {onHome && active === l.id && (
                    <motion.span
                      layoutId="nav-active"
                      className="absolute inset-x-2 -bottom-0.5 h-0.5 rounded-full"
                      style={{ background: 'linear-gradient(90deg, hsl(var(--brand)), hsl(var(--accent)))' }}
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </button>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <button
              className="icon-btn lg:hidden"
              aria-label="Toggle menu"
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22 }}
            className="container-x lg:hidden"
          >
            <ul className="panel mt-2 grid gap-1 p-2">
              {navLinks.map((l) => (
                <li key={l.id}>
                  <button
                    onClick={() => go(l.id)}
                    className={`w-full rounded-xl px-4 py-3 text-left text-[0.95rem] transition-colors ${
                      onHome && active === l.id ? 'text-brand' : 'text-ink hover:text-brand'
                    }`}
                  >
                    {l.label}
                  </button>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
