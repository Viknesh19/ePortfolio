import { useRef } from 'react'
import { Link, useParams } from 'react-router-dom'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowLeft, ArrowRight, ArrowUpRight, Github } from 'lucide-react'
import { projects } from '../data/profile'
import { asset } from '../lib/asset'
import { Reveal } from '../components/ui/Reveal'

export function ProjectDetail() {
  const { id } = useParams()
  const idx = projects.findIndex((p) => p.id === id)
  const p = projects[idx]
  const heroRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] })
  const imgY = useTransform(scrollYProgress, [0, 1], ['0%', '28%'])
  const imgScale = useTransform(scrollYProgress, [0, 1], [1.05, 1.2])

  if (!p) {
    return (
      <main className="container-x grid min-h-[70vh] place-items-center pt-28 text-center">
        <div>
          <h1 className="font-display text-3xl font-semibold text-ink">Project not found</h1>
          <Link to="/" className="btn mt-6 inline-flex">
            <ArrowLeft size={16} /> Back home
          </Link>
        </div>
      </main>
    )
  }

  const next = projects[(idx + 1) % projects.length]
  const Icon = p.icon

  return (
    <main className="pt-24 sm:pt-28">
      {/* Hero */}
      <div className="container-x">
        <button
          onClick={() => window.history.back()}
          className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-brand"
        >
          <ArrowLeft size={16} /> Back
        </button>

        <div ref={heroRef} className="relative mt-5 h-[46vh] min-h-[320px] overflow-hidden rounded-3xl">
          <motion.div style={{ y: imgY, scale: imgScale }} className="absolute inset-0">
            {p.image ? (
              <img src={asset(p.image)} alt={p.title} className="h-full w-full object-cover" />
            ) : (
              <div
                className="grid h-full w-full place-items-center"
                style={{
                  background:
                    'radial-gradient(circle at 30% 20%, hsl(var(--brand) / 0.25), transparent 60%), linear-gradient(135deg, hsl(var(--bg-2)), hsl(var(--bg)))',
                }}
              >
                {Icon && <Icon size={90} className="text-brand/70" strokeWidth={1.2} />}
              </div>
            )}
          </motion.div>
          <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg, transparent 30%, hsl(var(--bg) / 0.92))' }} />
          <div className="absolute inset-x-0 bottom-0 p-6 sm:p-10">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="chip">{p.category}</span>
              <span className="font-mono text-muted">
                {p.year} · {p.role}
              </span>
            </div>
            <h1 className="mt-3 max-w-3xl font-display text-3xl font-semibold text-ink sm:text-4xl md:text-5xl">
              {p.title}
            </h1>
          </div>
        </div>
      </div>

      {/* Body */}
      <div className="container-x mt-12 grid gap-10 lg:grid-cols-[1fr_0.55fr]">
        <div>
          <Reveal>
            <h2 className="font-display text-sm font-semibold uppercase tracking-wider text-accent">Overview</h2>
            <p className="mt-3 text-lg leading-relaxed text-muted">{p.description}</p>
          </Reveal>

          <Reveal delay={0.05}>
            <h2 className="mt-10 font-display text-sm font-semibold uppercase tracking-wider text-accent">Highlights</h2>
            <ul className="mt-4 space-y-3">
              {p.highlights.map((h) => (
                <li key={h} className="flex gap-3 rounded-xl border border-line/10 bg-surface/5 p-4 text-muted">
                  <ArrowRight size={18} className="mt-0.5 shrink-0 text-brand" />
                  {h}
                </li>
              ))}
            </ul>
          </Reveal>

          {p.impact && (
            <Reveal delay={0.05}>
              <div className="mt-8 rounded-2xl border border-brand/20 bg-brand/10 p-6">
                <span className="font-mono text-xs uppercase tracking-wider text-accent">// impact</span>
                <p className="mt-2 text-lg text-ink">{p.impact}</p>
              </div>
            </Reveal>
          )}
        </div>

        {/* Sticky meta */}
        <aside className="lg:sticky lg:top-28 lg:self-start">
          <div className="panel p-6">
            <dl className="grid gap-4">
              <div>
                <dt className="font-mono text-xs text-accent">Role</dt>
                <dd className="mt-1 font-medium text-ink">{p.role}</dd>
              </div>
              <div>
                <dt className="font-mono text-xs text-accent">Year</dt>
                <dd className="mt-1 font-medium text-ink">{p.year}</dd>
              </div>
              <div>
                <dt className="font-mono text-xs text-accent">Category</dt>
                <dd className="mt-1 font-medium text-ink">{p.category}</dd>
              </div>
              <div>
                <dt className="font-mono text-xs text-accent">Tech</dt>
                <dd className="mt-2 flex flex-wrap gap-2">
                  {p.tags.map((t) => (
                    <span key={t} className="tag">
                      {t}
                    </span>
                  ))}
                </dd>
              </div>
            </dl>
            {(p.links?.github || p.links?.live) && (
              <div className="mt-6 flex flex-wrap gap-3">
                {p.links?.live && (
                  <a href={p.links.live} target="_blank" rel="noopener noreferrer" className="btn flex-1">
                    Live <ArrowUpRight size={16} />
                  </a>
                )}
                {p.links?.github && (
                  <a href={p.links.github} target="_blank" rel="noopener noreferrer" className="btn-ghost flex-1">
                    <Github size={16} /> Code
                  </a>
                )}
              </div>
            )}
          </div>
        </aside>
      </div>

      {/* Next project */}
      <div className="container-x mt-20">
        <Link
          to={`/projects/${next.id}`}
          className="panel group flex items-center justify-between gap-4 p-6 transition-transform hover:-translate-y-1"
        >
          <div>
            <span className="font-mono text-xs text-accent">// next project</span>
            <p className="mt-1 font-display text-xl font-semibold text-ink group-hover:text-brand">{next.title}</p>
          </div>
          <ArrowRight className="shrink-0 text-brand transition-transform group-hover:translate-x-1" />
        </Link>
      </div>
    </main>
  )
}
