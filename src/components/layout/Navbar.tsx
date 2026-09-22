import { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X, Sun, Moon, Command, FileDown } from 'lucide-react'
import { navLinks, allSections, profile } from '../../data/profile'
import { useTheme } from '../../hooks/useTheme'
import { asset } from '../../lib/asset'

export function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('home')
  const { theme, toggle } = useTheme()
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
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    )
    allSections.forEach((l) => {
      const el = document.getElementById(l.id)
      if (el) obs.observe(el)
    })
    return () => obs.disconnect()
  }, [onHome])

  // lock body scroll while the mobile menu is open
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  const scrollToId = (id: string) => {
    const el = document.getElementById(id)
    if (!el) return
    const lenis = window.__lenis
    if (lenis) lenis.scrollTo(el, { offset: -72 })
    else el.scrollIntoView({ behavior: 'smooth' })
  }

  const go = (id: string) => {
    setOpen(false)
    if (!onHome) {
      navigate('/')
      window.setTimeout(() => scrollToId(id), 180)
    } else {
      scrollToId(id)
    }
  }

  return (
    <header className="fixed inset-x-0 top-0 z-nav pt-3 sm:pt-4">
      <nav className="container-x">
        <div
          className={`flex items-center justify-between gap-3 rounded-xl px-3 py-2.5 transition-all duration-300 ${
            scrolled || !onHome || open ? 'holo-panel' : 'border border-transparent'
          }`}
        >
          <button
            onClick={() => go('home')}
            className="flex items-center gap-2.5"
            aria-label="Home — Viknesh"
            data-cursor-hover
          >
            <span
              className="grid h-9 w-9 place-items-center rounded-lg font-display text-[0.9rem] font-bold text-[hsl(0_0%_3%)]"
              style={{
                background: 'linear-gradient(135deg, hsl(var(--brand)), hsl(var(--brand-2)))',
                boxShadow: '0 0 18px hsl(var(--brand) / 0.4)',
              }}
            >
              VK
            </span>
            <span className="hidden font-display text-sm font-semibold tracking-[0.18em] text-ink sm:block">
              VK<span className="text-brand">//</span>OS
            </span>
          </button>

          <ul className="hidden items-center gap-1 lg:flex">
            {navLinks.map((l) => (
              <li key={l.id} className={l.wide ? 'hidden xl:block' : undefined}>
                <button
                  onClick={() => go(l.id)}
                  className={`relative rounded-lg px-3 py-2 font-display text-[0.8rem] font-medium uppercase tracking-[0.08em] transition-colors ${
                    onHome && active === l.id ? 'text-brand' : 'text-ink/70 hover:text-ink'
                  }`}
                >
                  {l.label}
                  {onHome && active === l.id && (
                    <motion.span
                      layoutId="nav-active"
                      className="absolute inset-x-2 -bottom-0.5 h-px rounded-full"
                      style={{
                        background: 'linear-gradient(90deg, hsl(var(--brand)), hsl(var(--accent)))',
                        boxShadow: '0 0 8px hsl(var(--brand) / 0.8)',
                      }}
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </button>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <button
              className="icon-btn hidden md:inline-flex"
              aria-label="Open command palette (Ctrl+K)"
              onClick={() => window.dispatchEvent(new CustomEvent('vk:palette'))}
            >
              <Command size={16} />
            </button>
            <button
              className="icon-btn"
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              onClick={toggle}
            >
              {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
            </button>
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

      {/* Mobile / tablet full menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="container-x lg:hidden"
          >
            <div className="holo-panel mt-2 max-h-[70vh] overflow-y-auto p-2" data-lenis-prevent>
              <ul className="grid gap-0.5">
                {allSections.map((l, i) => (
                  <motion.li
                    key={l.id}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.03 * i, duration: 0.3 }}
                  >
                    <button
                      onClick={() => go(l.id)}
                      className={`flex w-full items-baseline gap-3 rounded-lg px-4 py-3 text-left transition-colors ${
                        onHome && active === l.id ? 'text-brand' : 'text-ink hover:text-brand'
                      }`}
                    >
                      <span className="font-mono text-[0.65rem] text-muted/70">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <span className="font-display text-[0.95rem] font-medium">{l.label}</span>
                    </button>
                  </motion.li>
                ))}
              </ul>
              <div className="mt-2 border-t border-line/10 p-3">
                <a
                  href={asset('Vikneshwaran-CV.pdf')}
                  download
                  className="flex items-center gap-2 font-mono text-[0.78rem] text-muted hover:text-brand"
                >
                  <FileDown size={15} /> Download CV — {profile.short}
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
