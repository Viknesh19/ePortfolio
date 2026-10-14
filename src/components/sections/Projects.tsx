import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Github, Award } from 'lucide-react'
import { projects, type Project } from '../../data/profile'
import { asset } from '../../lib/asset'
import { SectionHeading } from '../ui/SectionHeading'
import { Reveal } from '../ui/Reveal'
import { TiltCard } from '../ui/TiltCard'

type Filter = { id: string; label: string; match: (p: Project) => boolean }

const FILTERS: Filter[] = [
  { id: 'all', label: 'ALL', match: () => true },
  { id: 'mobile', label: 'MOBILE', match: (p) => /flutter|mobile/i.test(p.tags.join(' ') + p.category) },
  {
    id: 'web',
    label: 'WEB',
    match: (p) => /html|css|php|javascript|canvas|web/i.test(p.tags.join(' ') + p.category),
  },
  { id: 'data', label: 'DATA', match: (p) => /python|pandas|data/i.test(p.tags.join(' ') + p.category) },
  {
    id: 'automation',
    label: 'AUTOMATION',
    match: (p) => /power|ocr|automation|c#|\.net/i.test(p.tags.join(' ') + p.category),
  },
  { id: 'ai', label: 'AI', match: (p) => /ai|chatbot|ocr|llm/i.test(p.tags.join(' ') + p.description) },
]

function CardMedia({ p }: { p: Project }) {
  if (p.image) {
    return (
      <div className="relative aspect-[16/10] overflow-hidden">
        <img
          src={asset(p.image)}
          alt={p.title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div className="scanlines pointer-events-none absolute inset-0 opacity-40" />
        <div
          className="absolute inset-0"
          style={{ background: 'linear-gradient(180deg, transparent 50%, hsl(var(--bg) / 0.82))' }}
        />
      </div>
    )
  }
  const Icon = p.icon!
  return (
    <div
      className="relative grid aspect-[16/10] place-items-center overflow-hidden"
      style={{
        background:
          'radial-gradient(circle at 50% 40%, hsl(var(--brand) / 0.16), transparent 70%), hsl(var(--bg-2))',
      }}
    >
      <Icon size={44} className="text-brand text-glow" />
      <div className="scanlines pointer-events-none absolute inset-0 opacity-40" />
    </div>
  )
}

export function Projects() {
  const [filter, setFilter] = useState('all')
  const list = useMemo(() => {
    const f = FILTERS.find((x) => x.id === filter) ?? FILTERS[0]
    return projects.filter(f.match)
  }, [filter])

  return (
    <section id="projects" className="section-pad relative z-content scroll-mt-20">
      <div className="container-x">
        <SectionHeading
          module="03"
          code="MISSION ARCHIVE"
          title={
            <>
              Deployed <span className="text-brand text-glow">missions</span>
            </>
          }
          subtitle="Selected projects across mobile, web, data, and automation — each one shipped, demoed, or in production."
        />

        {/* filters */}
        {/* one scrollable row on phones — wrapping six low-contrast chips over the
            3D world made them near-invisible and ragged */}
        <Reveal
          delay={0.05}
          className="-mx-5 mt-8 flex gap-2 overflow-x-auto px-5 pb-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0"
        >
          {FILTERS.map((f) => (
            <button
              key={f.id}
              onClick={() => setFilter(f.id)}
              className={`min-h-11 shrink-0 rounded-full border px-4 py-1.5 font-mono text-[0.68rem] tracking-[0.14em] backdrop-blur transition-all duration-300 sm:min-h-0 ${
                filter === f.id
                  ? 'border-brand bg-brand/15 text-brand shadow-glow'
                  : 'border-line/25 bg-bg-2/80 text-ink/70 hover:border-brand/40 hover:text-ink'
              }`}
              aria-pressed={filter === f.id}
            >
              {f.label}
            </button>
          ))}
          <span className="ml-auto hidden items-center font-mono text-[0.65rem] text-muted/60 sm:flex">
            {list.length} / {projects.length} records
          </span>
        </Reveal>

        <motion.div layout className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {list.map((p) => (
              <motion.article
                layout
                key={p.id}
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className={p.featured ? 'sm:col-span-2 lg:col-span-2' : ''}
              >
                <TiltCard className="group h-full">
                  <div className="holo-panel flex h-full flex-col overflow-hidden transition-shadow duration-300 group-hover:shadow-glow">
                    <Link to={`/projects/${p.id}`} className="block" aria-label={`${p.title} — details`}>
                      <CardMedia p={p} />
                    </Link>

                    <div className="flex flex-1 flex-col p-5">
                      <div className="flex items-center justify-between gap-3 font-mono text-[0.62rem] tracking-[0.16em] text-muted/80">
                        <span className="text-brand">{p.category.toUpperCase()}</span>
                        <span>{p.year}</span>
                      </div>

                      <h3 className="mt-2.5 font-display text-[1.05rem] font-semibold leading-snug text-ink">
                        <Link to={`/projects/${p.id}`} className="transition-colors hover:text-brand">
                          {p.title}
                        </Link>
                      </h3>

                      <p className="mt-2 line-clamp-3 text-[0.85rem] leading-relaxed text-muted">
                        {p.description}
                      </p>

                      {p.impact && p.featured && (
                        <p className="mt-3 flex items-start gap-2 text-[0.8rem] text-ink/85">
                          <Award size={14} className="mt-0.5 shrink-0 text-accent" />
                          {p.impact}
                        </p>
                      )}

                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {p.tags.slice(0, 4).map((t) => (
                          <span key={t} className="chip !px-2.5 !py-1 !text-[0.62rem]">
                            {t}
                          </span>
                        ))}
                      </div>

                      <div className="mt-auto flex items-center gap-3 pt-5">
                        <Link
                          to={`/projects/${p.id}`}
                          className="inline-flex min-h-11 items-center gap-1.5 font-mono text-[0.7rem] tracking-[0.1em] text-brand transition-[gap] hover:gap-2.5 sm:min-h-0"
                        >
                          OPEN FILE <ArrowUpRight size={13} />
                        </Link>
                        {p.links?.github && (
                          <a
                            href={p.links.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="ml-auto text-muted transition-colors hover:text-ink"
                            aria-label={`${p.title} on GitHub`}
                          >
                            <Github size={16} />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </TiltCard>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}
