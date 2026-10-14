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
      <main className="container-x relative z-content grid min-h-[70vh] place-items-center pt-28 text-center">
        <div>
          <p className="font-mono text-[0.7rem] tracking-[0.25em] text-brand">ERROR 404</p>
          <h1 className="mt-3 font-display text-3xl font-semibold text-ink">Record not found</h1>
          <Link to="/" className="btn-ghost mt-8 inline-flex">
            <ArrowLeft size={16} /> Back to VK//OS
          </Link>
        </div>
      </main>
    )
  }

  const next = projects[(idx + 1) % projects.length]
  const Icon = p.icon

  return (
    <main id="main" tabIndex={-1} className="relative z-content pt-24 outline-none sm:pt-28">
      {/* Hero */}
      <div className="container-x">
        <button
          onClick={() => window.history.back()}
          className="inline-flex items-center gap-2 font-mono text-[0.75rem] tracking-[0.1em] text-muted transition-colors hover:text-brand"
        >
          <ArrowLeft size={15} /> BACK
        </button>

        <div
          ref={heroRef}
          className="hud-frame relative mt-5 h-[46vh] min-h-[320px] overflow-hidden rounded-2xl border border-line/15"
        >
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
          <div className="scanlines pointer-events-none absolute inset-0 opacity-30" />
          <div
            className="absolute inset-0"
            style={{ background: 'linear-gradient(180deg, transparent 30%, hsl(var(--bg) / 0.92))' }}
          />
          <div className="absolute inset-x-0 bottom-0 p-6 sm:p-10">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="chip !text-[0.62rem]">{p.category.toUpperCase()}</span>
              <span className="font-mono text-[0.7rem] text-muted">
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
            <h2 className="font-mono text-[0.7rem] font-semibold tracking-[0.25em] text-brand">
              MISSION BRIEF
            </h2>
            <p className="mt-3 max-w-[70ch] text-lg leading-relaxed text-muted">{p.description}</p>
          </Reveal>

          <Reveal delay={0.05}>
            <h2 className="mt-10 font-mono text-[0.7rem] font-semibold tracking-[0.25em] text-brand">
              KEY SYSTEMS
            </h2>
            <ul className="mt-4 space-y-3">
              {p.highlights.map((h) => (
                <li key={h} className="holo-panel flex gap-3 p-4 text-[0.92rem] text-muted">
                  <ArrowRight size={17} className="mt-0.5 shrink-0 text-brand" />
                  {h}
                </li>
              ))}
            </ul>
          </Reveal>

          {p.impact && (
            <Reveal delay={0.05}>
              <div className="hud-frame mt-8 rounded-xl border border-brand/25 bg-brand/10 p-6">
                <span className="font-mono text-[0.65rem] tracking-[0.25em] text-brand">
                  MISSION OUTCOME
                </span>
                <p className="mt-2 text-lg text-ink">{p.impact}</p>
              </div>
            </Reveal>
          )}
        </div>

        {/* Sticky meta */}
        <aside className="lg:sticky lg:top-28 lg:self-start">
          <div className="holo-panel p-6">
            <dl className="grid gap-4">
              {(
                [
                  ['ROLE', p.role],
                  ['YEAR', p.year],
                  ['CATEGORY', p.category],
                ] as const
              ).map(([k, v]) => (
                <div key={k}>
                  <dt className="font-mono text-[0.62rem] tracking-[0.2em] text-muted">{k}</dt>
                  <dd className="mt-1 font-medium text-ink">{v}</dd>
                </div>
              ))}
              <div>
                <dt className="font-mono text-[0.62rem] tracking-[0.2em] text-muted">STACK</dt>
                <dd className="mt-2 flex flex-wrap gap-1.5">
                  {p.tags.map((t) => (
                    <span key={t} className="chip !px-2.5 !py-1 !text-[0.62rem]">
                      {t}
                    </span>
                  ))}
                </dd>
              </div>
            </dl>
            {(p.links?.github || p.links?.live) && (
              <div className="mt-6 flex flex-wrap gap-3">
                {p.links?.live && (
                  <a
                    href={p.links.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-neon flex-1 !px-4 !py-2.5 !text-[0.75rem]"
                  >
                    Live <ArrowUpRight size={15} />
                  </a>
                )}
                {p.links?.github && (
                  <a
                    href={p.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-ghost flex-1 !px-4 !py-2.5 !text-[0.75rem]"
                  >
                    <Github size={15} /> Code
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
          className="holo-panel group flex items-center justify-between gap-4 p-6 transition-transform duration-300 hover:-translate-y-1"
        >
          <div>
            <span className="font-mono text-[0.62rem] tracking-[0.25em] text-brand">
              NEXT MISSION
            </span>
            <p className="mt-1 font-display text-xl font-semibold text-ink transition-colors group-hover:text-brand">
              {next.title}
            </p>
          </div>
          <ArrowRight className="shrink-0 text-brand transition-transform duration-300 group-hover:translate-x-1.5" />
        </Link>
      </div>
    </main>
  )
}
