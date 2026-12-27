import { ArrowUp, FileDown } from 'lucide-react'
import { profile } from '../../data/profile'
import { asset } from '../../lib/asset'

export function Footer() {
  return (
    <footer className="relative z-content text-halo border-t border-line bg-bg/60 py-8">
      <div className="container-x flex flex-col justify-between gap-8 md:flex-row md:items-center">
        <div>
          <p className="font-display font-semibold text-ink">
            VK<span className="text-brand">//</span>OS
          </p>
          <p className="mt-2 text-label">
            © {new Date().getFullYear()} {profile.name}. Built with React and Three.js.
          </p>
          <p className="mt-2 hidden text-label md:block">
            Press <span className="kbd">Ctrl</span> <span className="kbd">K</span> for commands. The Konami code still
            works.
          </p>
        </div>

        <div className="-ml-4 flex flex-wrap md:ml-0">
          <a
            href={asset('Vikneshwaran-CV.pdf')}
            download
            className="icon-btn"
            aria-label="Download CV"
            title="Download CV"
          >
            <FileDown size={20} />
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
              <s.icon size={20} />
            </a>
          ))}
          <button
            onClick={() => (window.__lenis ? window.__lenis.scrollTo(0) : window.scrollTo(0, 0))}
            className="icon-btn"
            aria-label="Back to top"
            title="Back to top"
          >
            <ArrowUp size={20} />
          </button>
        </div>
      </div>
    </footer>
  )
}
