import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Github, X } from 'lucide-react'
import { projects, type Project } from '../../data/profile'
import { asset } from '../../lib/asset'
import { fadeUp, staggerContainer, viewportOnce } from '../../lib/motion'
import { SectionHeading } from '../ui/SectionHeading'

function CardMedia({ p }: { p: Project }) {
  if (p.image) {
    return (
      <div className="relative aspect-[16/10] overflow-hidden">
        <img
          src={asset(p.image)}
          alt={p.title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div
          className="absolute inset-0"
          style={{ background: 'linear-gradient(180deg, transparent 55%, hsl(var(--bg) / 0.7))' }}
        />
      </div>
    )
  }
  const Icon = p.icon!
  return (
    <div
      className="grid aspect-[16/10] place-items-center overflow-hidden"
      style={{
        background:
          'radial-gradient(circle at 30% 20%, hsl(var(--brand) / 0.2), transparent 60%), linear-gradient(135deg, hsl(var(--surface) / 0.06), hsl(var(--surface) / 0.02))',
      }}
    >
      <Icon size={62} className="text-brand/70" strokeWidth={1.4} />
    </div>
  )
}

function ProjectCard({ p, onOpen }: { p: Project; onOpen: () => void }) {
  return (
    <motion.article
      variants={fadeUp}
      onClick={onOpen}
      whileHover={{ y: -6 }}
      transition={{ type: 'spring', stiffness: 300, damping: 24 }}
      className={`panel group cursor-pointer overflow-hidden ${p.featured ? 'md:col-span-2' : ''}`}
    >
      <div className={p.featured ? 'grid md:grid-cols-2' : ''}>
        <CardMedia p={p} />
        <div className="p-5 sm:p-6">
          <div className="flex items-center gap-2 text-xs">
            <span className="font-mono text-accent">{p.category}</span>
            <span className="text-muted">/ {p.year}</span>
          </div>
          <h3 className="mt-2 font-display text-lg font-semibold text-ink transition-colors group-hover:text-brand">
            {p.title}
          </h3>
          <p className="mt-2 line-clamp-2 text-sm text-muted">{p.description}</p>
          <div className="mt-4 flex flex-wrap gap-1.5">
            {p.tags.slice(0, 4).map((t) => (
              <span key={t} className="tag">
                {t}
              </span>
            ))}
          </div>
          <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-brand">
            View details <ArrowUpRight size={16} />
          </span>
        </div>
      </div>
    </motion.article>
  )
}

function ProjectModal({ p, onClose }: { p: Project | null; onClose: () => void }) {
  useEffect(() => {
    if (!p) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [p, onClose])

  return (
    <AnimatePresence>
      {p && (
        <motion.div
          className="fixed inset-0 z-[70] grid place-items-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <div
            className="absolute inset-0 bg-[hsl(220_45%_3%/0.7)] backdrop-blur-sm"
            onClick={onClose}
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={p.title}
            className="panel relative z-10 max-h-[88vh] w-full max-w-2xl overflow-y-auto"
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: 'spring', damping: 26, stiffness: 300 }}
          >
            <button onClick={onClose} className="icon-btn absolute right-3 top-3 z-10" aria-label="Close">
              <X size={18} />
            </button>
            <CardMedia p={p} />
            <div className="p-6">
              <div className="flex items-center gap-2 text-xs">
                <span className="font-mono text-accent">{p.category}</span>
                <span className="text-muted">/ {p.year}</span>
              </div>
              <h3 className="mt-2 font-display text-2xl font-semibold text-ink">{p.title}</h3>
              <p className="mt-1 text-sm text-brand">{p.role}</p>
              <p className="mt-4 text-muted">{p.description}</p>

              <h4 className="mt-6 font-display font-semibold text-ink">Highlights</h4>
              <ul className="mt-2 space-y-1.5">
                {p.highlights.map((h) => (
                  <li key={h} className="flex gap-2.5 text-sm text-muted">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                    {h}
                  </li>
                ))}
              </ul>

              {p.impact && (
                <div className="mt-5 rounded-xl border border-brand/20 bg-brand/10 p-4 text-sm text-ink">
                  <span className="font-semibold">Impact - </span>
                  {p.impact}
                </div>
              )}

              <div className="mt-5 flex flex-wrap gap-2">
                {p.tags.map((t) => (
                  <span key={t} className="tag">
                    {t}
                  </span>
                ))}
              </div>

              {(p.links?.github || p.links?.live) && (
                <div className="mt-6 flex flex-wrap gap-3">
                  {p.links?.live && (
                    <a href={p.links.live} target="_blank" rel="noopener noreferrer" className="btn">
                      Live <ArrowUpRight size={16} />
                    </a>
                  )}
                  {p.links?.github && (
                    <a
                      href={p.links.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-ghost"
                    >
                      <Github size={16} /> Code
                    </a>
                  )}
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export function Projects() {
  const [selected, setSelected] = useState<Project | null>(null)

  return (
    <section id="projects" className="scroll-mt-24 py-20 sm:py-28">
      <div className="container-x">
        <SectionHeading
          kicker="// projects"
          center
          title={
            <>
              Selected <span className="text-gradient">work</span>
            </>
          }
          subtitle="A mix of shipped apps, automations, and data work. Click any card for the full case study."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3"
        >
          {projects.map((p) => (
            <ProjectCard key={p.id} p={p} onOpen={() => setSelected(p)} />
          ))}
        </motion.div>
      </div>

      <ProjectModal p={selected} onClose={() => setSelected(null)} />
    </section>
  )
}
