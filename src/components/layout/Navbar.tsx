import { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X, Sun, Moon, Command, FileDown } from 'lucide-react'
import { navLinks, allSections } from '../../data/profile'
import { useTheme } from '../../hooks/useTheme'
import { asset } from '../../lib/asset'
import { useGoTo } from './SmoothScroll'

export function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('home')
  const { theme, toggle } = useTheme()
  const goTo = useGoTo()
  const onHome = useLocation().pathname === '/'

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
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

  // while the phone menu is open the page holds still; Escape or a wider screen closes it
  const menuButton = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    if (!open) return
    const close = () => setOpen(false)
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      close()
      menuButton.current?.focus()
    }
    const wide = window.matchMedia('(min-width: 1024px)')
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    wide.addEventListener('change', close)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
      wide.removeEventListener('change', close)
    }
  }, [open])

  const go = (id: string) => {
    setOpen(false)
    goTo(id)
  }

  return (
    <header className="fixed inset-x-0 top-0 z-nav pt-4">
      <nav className="container-x" aria-label="Main">
        <div
          className={`-mx-4 flex h-16 items-center justify-between gap-4 rounded-2xl px-4 ${
            scrolled || !onHome || open ? 'glass !rounded-2xl [--glass:0.88]' : ''
          }`}
        >
          <button
            onClick={() => go('home')}
            className="flex h-12 items-center font-display text-title font-bold text-ink"
            aria-label="Viknesh, home"
          >
            VK<span className="text-brand">//</span>OS
          </button>

          <ul className="hidden items-center gap-2 lg:flex">
            {navLinks.map((l) => {
              const on = onHome && active === l.id
              return (
                <li key={l.id} className={l.wide ? 'hidden xl:block' : undefined}>
                  <button
                    onClick={() => go(l.id)}
                    aria-current={on ? 'true' : undefined}
                    className={`relative h-12 px-2 font-display font-medium transition-colors ${
                      on ? 'text-ink' : 'hover:text-ink'
                    }`}
                  >
                    {l.label}
                    {on && (
                      <motion.span
                        layoutId="nav-active"
                        className="absolute inset-x-2 bottom-2 h-px bg-brand"
                        transition={{ type: 'spring', stiffness: 380, damping: 34 }}
                      />
                    )}
                  </button>
                </li>
              )
            })}
          </ul>

          <div className="-mr-2 flex items-center">
            <button
              className="icon-btn hidden md:inline-flex"
              aria-label="Open command palette (Ctrl+K)"
              title="Commands (Ctrl+K)"
              onClick={() => window.dispatchEvent(new CustomEvent('vk:palette'))}
            >
              <Command size={20} />
            </button>
            <button
              className="icon-btn"
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              onClick={toggle}
            >
              {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
            </button>
            <button
              ref={menuButton}
              className="icon-btn lg:hidden"
              aria-label="Menu"
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* phone and tablet menu */}
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, transition: { duration: 0.12 } }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="glass -mx-4 mt-2 max-h-[80svh] overflow-y-auto !bg-panel/95 p-2 lg:hidden"
              data-lenis-prevent
            >
              <ul>
                {allSections.map((l) => {
                  const on = onHome && active === l.id
                  return (
                    <li key={l.id}>
                      <button
                        onClick={() => go(l.id)}
                        aria-current={on ? 'true' : undefined}
                        className={`flex h-12 w-full items-center justify-between rounded-xl px-4 font-display text-title font-medium ${
                          on ? 'bg-ink/10 text-ink' : 'text-ink/80'
                        }`}
                      >
                        {l.label}
                        {on && <span className="h-2 w-2 rounded-full bg-brand" />}
                      </button>
                    </li>
                  )
                })}
              </ul>
              <a href={asset('Vikneshwaran-CV.pdf')} download className="btn btn-primary mt-2 w-full">
                <FileDown size={20} /> Download CV
              </a>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  )
}
