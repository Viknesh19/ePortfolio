import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Search, Compass, FileDown, Palette, SunMoon, Zap, type LucideIcon } from 'lucide-react'
import { allSections, cvVariants, profile } from '../../data/profile'
import { toggleAccent, toggleTheme, useTheme } from '../../hooks/useTheme'
import { scrollBus, toggleOverdrive } from '../../lib/scrollBus'
import { asset } from '../../lib/asset'
import { useGoTo } from './SmoothScroll'

type Cmd = { id: string; label: string; hint: string; icon: LucideIcon; run: () => void }

export function CommandPalette() {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [index, setIndex] = useState(0)
  const inputRef = useRef<HTMLInputElement>(null)
  const listRef = useRef<HTMLUListElement>(null)
  const { theme } = useTheme()
  const goTo = useGoTo()

  const close = useCallback(() => {
    setOpen(false)
    setQuery('')
    setIndex(0)
  }, [])

  const commands = useMemo<Cmd[]>(
    () => [
      ...allSections.map((s) => ({
        id: `nav-${s.id}`,
        label: s.label,
        hint: 'Go to',
        icon: Compass,
        run: () => goTo(s.id),
      })),
      ...cvVariants.map((v) => ({
        id: `cv-${v.id}`,
        label: `Download CV: ${v.label}`,
        hint: 'PDF',
        icon: FileDown,
        run: () => {
          const a = document.createElement('a')
          a.href = asset(v.file)
          a.download = ''
          a.click()
        },
      })),
      ...profile.socials.map((s) => ({
        id: s.label,
        label: s.label,
        hint: 'Open',
        icon: s.icon,
        run: () => {
          if (s.href.startsWith('mailto:')) window.location.href = s.href
          else window.open(s.href, '_blank', 'noopener')
        },
      })),
      {
        id: 'theme',
        label: theme === 'dark' ? 'Use light theme' : 'Use dark theme',
        hint: 'Look',
        icon: SunMoon,
        run: toggleTheme,
      },
      ...(theme === 'dark'
        ? [{ id: 'accent', label: 'Switch accent colour', hint: 'Lime or cyan', icon: Palette, run: toggleAccent }]
        : []),
      {
        id: 'overdrive',
        label: scrollBus.boost > 0 ? 'Disable overdrive' : 'Enable overdrive',
        hint: 'Easter egg',
        icon: Zap,
        run: toggleOverdrive,
      },
    ],
    // `open` refreshes the overdrive label each time the palette is shown
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [goTo, theme, open],
  )

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return q ? commands.filter((c) => `${c.hint} ${c.label}`.toLowerCase().includes(q)) : commands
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
      inputRef.current?.focus()
    } else {
      returnFocus.current?.focus({ preventScroll: true })
      returnFocus.current = null
    }
    // freeze the page behind the modal (Lenis owns page scrolling)
    const lenis = window.__lenis
    if (open) lenis?.stop()
    else lenis?.start()
    return () => lenis?.start()
  }, [open])

  useEffect(() => setIndex(0), [query])
  useEffect(() => {
    listRef.current?.querySelector('[aria-selected="true"]')?.scrollIntoView({ block: 'nearest' })
  }, [index])

  const run = (c: Cmd) => {
    close()
    window.__lenis?.start() // a frozen page ignores the jump to a section
    c.run()
  }

  const onInputKey = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setIndex((i) => Math.min(i + 1, filtered.length - 1))
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setIndex((i) => Math.max(i - 1, 0))
    } else if (e.key === 'Enter' && filtered[index]) {
      run(filtered[index])
    } else if (e.key === 'Tab') {
      e.preventDefault() // the input is the only stop inside the dialog
    }
  }

  // opened from the keyboard many times a visit, so it appears without an animation
  if (!open) return null
  return (
    <div
      className="fixed inset-0 z-palette flex items-start justify-center bg-bg/60 px-4 pt-[14vh]"
      onMouseDown={(e) => e.target === e.currentTarget && close()}
      role="dialog"
      aria-modal="true"
      aria-label="Commands"
    >
      <div className="glass w-full max-w-[36rem] overflow-hidden !bg-panel/90">
        <div className="flex h-16 items-center gap-4 border-b border-line px-6">
          <Search size={20} className="shrink-0" />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={onInputKey}
            placeholder="Where to?"
            className="h-full w-full bg-transparent text-ink outline-none placeholder:text-muted"
            role="combobox"
            aria-expanded="true"
            aria-controls="commands"
            aria-activedescendant={filtered[index] && `cmd-${filtered[index].id}`}
            aria-label="Search commands"
          />
          <span className="kbd shrink-0 text-label">esc</span>
        </div>

        <ul
          ref={listRef}
          id="commands"
          role="listbox"
          aria-label="Commands"
          className="max-h-[50vh] overflow-y-auto p-2"
          data-lenis-prevent
        >
          {filtered.length === 0 && (
            <li className="px-4 py-6">Nothing called “{query}”. Try “CV”, “projects” or “theme”.</li>
          )}
          {filtered.map((c, i) => (
            <li
              key={c.id}
              id={`cmd-${c.id}`}
              role="option"
              aria-selected={i === index}
              onMouseMove={() => setIndex(i)}
              onClick={() => run(c)}
              className={`flex h-12 cursor-pointer items-center gap-4 rounded-xl px-4 ${
                i === index ? 'bg-ink/10 text-ink' : ''
              }`}
            >
              <c.icon size={20} className={i === index ? 'text-brand' : ''} />
              <span className="flex-1 truncate">{c.label}</span>
              <span className="text-label text-muted">{c.hint}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
