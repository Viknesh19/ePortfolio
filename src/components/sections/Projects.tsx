import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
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
      <Icon size={62} className="text-brand/70 transition-transform duration-500 group-hover:scale-110" strokeWidth={1.4} />
    </div>
  )
}

function ProjectCard({ p }: { p: Project }) {
  return (
    <motion.div
      variants={fadeUp}
      whileHover={{ y: -6 }}
      transition={{ type: 'spring', stiffness: 300, damping: 24 }}
      className={p.featured ? 'md:col-span-2' : ''}
    >
      <Link
        to={`/projects/${p.id}`}
        data-cursor
        className="panel group block h-full overflow-hidden"
        aria-label={`Open case study: ${p.title}`}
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
              View case study{' '}
              <ArrowUpRight size={16} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </div>
        </div>
      </Link>
    </motion.div>
  )
}

const FILTERS = ['All', 'Web', 'Mobile', 'Data', 'AI & Automation'] as const
type Filter = (typeof FILTERS)[number]
const TOPICS: Record<string, Filter[]> = {
  cartip: ['Mobile', 'AI & Automation'],
  ocr: ['AI & Automation'],
  'power-platform': ['AI & Automation'],
  'data-viz': ['Data'],
  'auto-label': ['AI & Automation'],
  'pne-systems': ['Web'],
  lily: ['Web'],
  leadership: [],
}

export function Projects() {
  const [filter, setFilter] = useState<Filter>('All')
  const shown = useMemo(
    () => (filter === 'All' ? projects : projects.filter((p) => TOPICS[p.id]?.includes(filter))),
    [filter],
  )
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
          subtitle="A mix of shipped apps, automations, and data work. Open any card for the full case study."
        />

        <div className="mt-8 flex flex-wrap justify-center gap-2">
          {FILTERS.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              data-cursor
              className={`rounded-full border px-4 py-2 text-sm transition-colors ${
                filter === f
                  ? 'border-transparent bg-brand text-[hsl(220_45%_7%)]'
                  : 'border-line/15 text-muted hover:text-ink'
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        <motion.div
          key={filter}
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3"
        >
          {shown.map((p) => (
            <ProjectCard key={p.id} p={p} />
          ))}
        </motion.div>
      </div>
    </section>
  )
}
