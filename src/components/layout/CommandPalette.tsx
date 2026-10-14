import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import {
  Search,
  CornerDownLeft,
  Compass,
  Github,
  Linkedin,
  Mail,
  FileDown,
  SunMoon,
  Zap,
} from 'lucide-react'
import { allSections, cvVariants, profile } from '../../data/profile'
import { toggleTheme } from '../../hooks/useTheme'
import { scrollBus } from '../../lib/scrollBus'
import { asset } from '../../lib/asset'

type Cmd = {
  id: string
  label: string
  hint: string
  icon: typeof Search
  run: () => void
}

export function CommandPalette() {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [index, setIndex] = useState(0)
  const inputRef = useRef<HTMLInputElement>(null)
  const navigate = useNavigate()
  const { pathname } = useLocation()

  const close = useCallback(() => {
    setOpen(false)
    setQuery('')
    setIndex(0)
  }, [])

  const goSection = useCallback(
    (id: string) => {
      const jump = () => {
        const el = document.getElementById(id)
        if (!el) return
        const lenis = window.__lenis
        if (lenis) lenis.scrollTo(el, { offset: -72 })
        else el.scrollIntoView({ behavior: 'smooth' })
      }
      if (pathname !== '/') {
        navigate('/')
        window.setTimeout(jump, 180)
      } else {
        jump()
      }
    },
    [navigate, pathname],
  )

  const commands = useMemo<Cmd[]>(
    () => [
      ...allSections.map((s) => ({
        id: `nav-${s.id}`,
        label: `Go to ${s.label}`,
        hint: 'Navigate',
        icon: Compass,
        run: () => goSection(s.id),
      })),
      ...cvVariants.map((v) => ({
        id: `cv-${v.id}`,
        label: `Download CV · ${v.label}`,
        hint: 'PDF',
        icon: FileDown,
        run: () => {
          const a = document.createElement('a')
          a.href = asset(v.file)
          a.download = ''
          a.click()
        },
      })),
      {
        id: 'github',
        label: 'Open GitHub',
        hint: 'External',
        icon: Github,
        run: () => window.open('https://github.com/Viknesh19', '_blank', 'noopener'),
      },
      {
        id: 'linkedin',
        label: 'Open LinkedIn',
        hint: 'External',
        icon: Linkedin,
        run: () =>
          window.open(
            'https://www.linkedin.com/in/vikneshwaran-murugaian-62281a359/',
            '_blank',
            'noopener',
          ),
      },
      {
        id: 'email',
        label: 'Send Email',
        hint: profile.email,
        icon: Mail,
        run: () => {
          window.location.href = `mailto:${profile.email}`
        },
      },
      {
        id: 'theme',
        label: 'Toggle Theme',
        hint: 'Dark / Blueprint',
        icon: SunMoon,
        run: () => toggleTheme(),
      },
      {
        id: 'overdrive',
        label: scrollBus.boost > 0 ? 'Disable Overdrive' : 'Enable Overdrive',
        hint: 'Easter egg',
        icon: Zap,
        run: () => {
          scrollBus.boost = scrollBus.boost > 0 ? 0 : 1
          window.dispatchEvent(new CustomEvent('vk:overdrive'))
        },
      },
    ],
    [goSection],
  )

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return commands
    return commands.filter(
      (c) => c.label.toLowerCase().includes(q) || c.hint.toLowerCase().includes(q),
    )
  }, [commands, query])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setOpen((v) => !v)
      }
      if (e.key === 'Escape') close()
    }
    const onOpenEvent = () => setOpen(true)
    window.addEventListener('keydown', onKey)
    window.addEventListener('vk:palette', onOpenEvent)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('vk:palette', onOpenEvent)
    }
  }, [close])

  // hand focus back to whatever opened the palette when it closes
  const returnFocus = useRef<HTMLElement | null>(null)
  useEffect(() => {
    if (open) {
      returnFocus.current = document.activeElement as HTMLElement | null
      window.setTimeout(() => inputRef.current?.focus(), 30)
    } else {
      returnFocus.current?.focus()
      returnFocus.current = null
    }
    // freeze the page behind the modal (Lenis owns page scrolling)
    const lenis = window.__lenis
    if (open) lenis?.stop()
    else lenis?.start()
    return () => lenis?.start()
  }, [open])

  useEffect(() => setIndex(0), [query])

  const onInputKey = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setIndex((i) => Math.min(i + 1, filtered.length - 1))
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setIndex((i) => Math.max(i - 1, 0))
    } else if (e.key === 'Enter' && filtered[index]) {
      filtered[index].run()
      close()
    }
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-palette grid place-items-start justify-items-center bg-bg/70 px-4 pt-[14vh] backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onMouseDown={(e) => e.target === e.currentTarget && close()}
          role="dialog"
          aria-modal="true"
          aria-label="Command palette"
        >
          <motion.div
            className="hud-frame holo-panel w-full max-w-lg overflow-hidden"
            initial={{ opacity: 0, y: -14, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="flex items-center gap-3 border-b border-line/10 px-4 py-3.5">
              <Search size={16} className="shrink-0 text-brand" />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={onInputKey}
                placeholder="Type a command…"
                className="w-full bg-transparent font-mono text-sm text-ink outline-none placeholder:text-muted/60"
                aria-label="Search commands"
              />
              <span className="kbd shrink-0">esc</span>
            </div>

            <ul className="max-h-[46vh] overflow-y-auto p-2" role="listbox" data-lenis-prevent>
              {filtered.length === 0 && (
                <li className="px-4 py-6 text-center font-mono text-xs text-muted">
                  no commands match “{query}”
                </li>
              )}
              {filtered.map((c, i) => (
                <li key={c.id} role="option" aria-selected={i === index}>
                  <button
                    onMouseEnter={() => setIndex(i)}
                    onClick={() => {
                      c.run()
                      close()
                    }}
                    className={`flex w-full items-center gap-3 rounded-lg px-3.5 py-2.5 text-left transition-colors ${
                      i === index ? 'bg-brand/10 text-ink' : 'text-muted hover:text-ink'
                    }`}
                  >
                    <c.icon size={15} className={i === index ? 'text-brand' : 'text-muted/70'} />
                    <span className="flex-1 text-sm">{c.label}</span>
                    <span className="font-mono text-[0.65rem] text-muted/60">{c.hint}</span>
                    {i === index && <CornerDownLeft size={13} className="text-brand" />}
                  </button>
                </li>
              ))}
            </ul>

            <div className="flex items-center gap-3 border-t border-line/10 px-4 py-2.5 font-mono text-[0.65rem] text-muted/70">
              <span className="flex items-center gap-1">
                <span className="kbd">↑↓</span> navigate
              </span>
              <span className="flex items-center gap-1">
                <span className="kbd">↵</span> run
              </span>
              <span className="ml-auto">
                VK<span className="text-brand">//</span>OS
              </span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
