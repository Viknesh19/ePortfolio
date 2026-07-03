import { ArrowUp } from 'lucide-react'
import { profile } from '../../data/profile'

export function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="mt-24 border-t border-line/10 py-10">
      <div className="container-x flex flex-col items-center justify-between gap-6 sm:flex-row">
        <div className="text-center sm:text-left">
          <div className="flex items-center justify-center gap-2 sm:justify-start">
            <span
              className="grid h-8 w-8 place-items-center rounded-lg font-display text-sm font-semibold text-[hsl(220_45%_7%)]"
              style={{ background: 'linear-gradient(135deg, hsl(var(--brand)), hsl(var(--accent)))' }}
            >
              VK
            </span>
            <span className="font-display font-semibold text-ink">{profile.name}</span>
          </div>
          <p className="mt-2 text-sm text-muted">
            &copy; {year} - Designed &amp; built with React, Framer Motion &amp; care.
          </p>
        </div>

        <div className="flex items-center gap-2">
          {profile.socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              className="icon-btn"
              aria-label={s.label}
            >
              <s.icon size={18} />
            </a>
          ))}
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="icon-btn"
            aria-label="Back to top"
          >
            <ArrowUp size={18} />
          </button>
        </div>
      </div>
    </footer>
  )
}
