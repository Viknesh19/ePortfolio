import { ArrowUp, FileDown } from 'lucide-react'
import { profile } from '../../data/profile'
import { asset } from '../../lib/asset'

export function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="relative z-content border-t border-line/10 py-10">
      <div className="container-x flex flex-col items-center justify-between gap-6 md:flex-row">
        <div className="text-center md:text-left">
          <div className="flex items-center justify-center gap-2.5 md:justify-start">
            <span
              className="grid h-8 w-8 place-items-center rounded-lg font-display text-sm font-bold text-[hsl(0_0%_3%)]"
              style={{
                background: 'linear-gradient(135deg, hsl(var(--brand)), hsl(var(--brand-2)))',
              }}
            >
              VK
            </span>
            <span className="font-display font-semibold tracking-[0.14em] text-ink">
              VK<span className="text-brand">//</span>OS
            </span>
          </div>
          <p className="mt-2 font-mono text-[0.72rem] text-muted">
            © {year} {profile.name} — React · Three.js · Framer Motion
          </p>
          <p className="mt-1 font-mono text-[0.65rem] text-muted/50">
            tip: press <span className="kbd">Ctrl</span>+<span className="kbd">K</span> · the old
            codes still work ↑↑↓↓←→←→BA
          </p>
        </div>

        <div className="flex items-center gap-2">
          <a
            href={asset('Vikneshwaran-CV.pdf')}
            download
            className="icon-btn"
            aria-label="Download CV"
            title="Download CV"
          >
            <FileDown size={17} />
          </a>
          {profile.socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              className="icon-btn"
              aria-label={s.label}
              title={s.label}
            >
              <s.icon size={17} />
            </a>
          ))}
          <button
            onClick={() => {
              const lenis = window.__lenis
              if (lenis) lenis.scrollTo(0)
              else window.scrollTo({ top: 0, behavior: 'smooth' })
            }}
            className="icon-btn"
            aria-label="Back to top"
            title="Back to top"
          >
            <ArrowUp size={17} />
          </button>
        </div>
      </div>
    </footer>
  )
}
