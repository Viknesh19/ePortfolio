import { useMemo, useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import { useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { projects, type Project } from '../../data/profile'
import { easeOutExpo } from '../../lib/motion'
import { Art } from '../ui/Art'
import { MorphLink } from '../ui/MorphLink'
import { SectionHeading } from '../ui/SectionHeading'

type Filter = { id: string; label: string; match: (p: Project) => boolean }

const FILTERS: Filter[] = [
  { id: 'all', label: 'All', match: () => true },
  { id: 'mobile', label: 'Mobile', match: (p) => /flutter|ionic|mobile/i.test(p.tags.join(' ') + p.category) },
  {
    id: 'web',
    label: 'Web',
    match: (p) => /html|css|php|javascript|canvas|react|web/i.test(p.tags.join(' ') + p.category),
  },
  { id: 'data', label: 'Data', match: (p) => /python|pandas|data/i.test(p.tags.join(' ') + p.category) },
  {
    id: 'automation',
    label: 'Automation',
    match: (p) => /power|ocr|automation|c#|\.net/i.test(p.tags.join(' ') + p.category),
  },
  // whole words: a bare /ai/ also matched "daily" and "training"
  { id: 'ai', label: 'AI', match: (p) => /\b(ai|chatbot|ocr|llm)\b/i.test(p.tags.join(' ') + ' ' + p.description) },
]

const WIDE = 'md:col-span-6 lg:col-span-7'
const NARROW = 'md:col-span-6 lg:col-span-5'
/** Rows alternate wide/narrow and narrow/wide. An odd count ends in a row of three, so no card is left alone. */
const span = (i: number, n: number) => {
  if (n === 1) return 'md:col-span-12'
  if (n % 2 && i >= n - 3) return i === n - 1 ? 'md:col-span-12 lg:col-span-4' : 'md:col-span-6 lg:col-span-4'
  return [WIDE, NARROW, NARROW, WIDE][i % 4]
}

/** Cards under the featured one before "Show more": three full rows. */
const FIRST = 6
const rank = (id?: string) => projects.findIndex((p) => p.id === id)
/** Stays true once the later cards have been needed, so coming back from a project finds its card. */
let expanded = false

type CardProps = { p: Project; morph: boolean; onOpen: () => void }

function Card({ p, morph, onOpen }: CardProps) {
  const page = `/projects/${p.id}`
  return (
    <MorphLink to={page} data-page={page} onClick={onOpen} className="group block">
      <Art
        id={p.id}
        alt=""
        morph={morph}
        className="h-64 rounded-3xl transition-transform duration-500 ease-out group-active:scale-[0.99] lg:h-80"
      />
      <div className="mt-6 flex items-start justify-between gap-6">
        <div>
          <h3 className="text-title">{p.title}</h3>
          <p className="mt-2 max-w-prose">{p.impact}</p>
          <p className="mt-2 text-label">
            {p.category}, {p.year}
          </p>
        </div>
        <ArrowUpRight
          size={24}
          className="mt-1 shrink-0 transition duration-300 ease-out group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-brand"
        />
      </div>
    </MorphLink>
  )
}

function Feature({ p, morph, onOpen }: CardProps) {
  const page = `/projects/${p.id}`
  return (
    <article data-page={page} className="relative">
      <MorphLink to={page} onClick={onOpen} aria-label={p.title} className="block">
        <Art id={p.id} alt="" eager morph={morph} className="aspect-[4/3] rounded-3xl lg:aspect-auto lg:h-[40rem]" />
      </MorphLink>
      {/* the details float over the foot of the picture */}
      <div className="glass relative mx-4 -mt-16 grid gap-6 p-6 md:grid-cols-[1fr_auto] md:items-end md:gap-16 md:p-8 lg:absolute lg:inset-x-6 lg:bottom-6 lg:m-0">
        <div>
          <h3 className="text-title">{p.title}</h3>
          <p className="mt-4 max-w-[44rem] text-ink/80">{p.description}</p>
          <p className="mt-2 font-medium text-ink">{p.impact}</p>
        </div>
        <MorphLink to={page} onClick={onOpen} className="btn btn-primary justify-self-start">
          Open {p.name} <ArrowUpRight size={20} />
        </MorphLink>
      </div>
    </article>
  )
}

export function Projects() {
  const [filter, setFilter] = useState('all')
  // the picture that travels: the card being opened, or the one we are coming back to
  const [opened, setOpened] = useState<string | undefined>(useLocation().state?.from)
  const [all, setAll] = useState(() => (expanded ||= rank(opened) > FIRST))
  const grid = useRef<HTMLUListElement>(null)
  const card = (p: Project) => ({
    p,
    morph: p.id === opened,
    // in the DOM before the browser takes its picture of the page
    onOpen: () => {
      expanded ||= rank(p.id) > FIRST
      flushSync(() => setOpened(p.id))
    },
  })
  const { feature, list } = useMemo(() => {
    const found = projects.filter(FILTERS.find((f) => f.id === filter)!.match)
    return { feature: found.find((p) => p.featured), list: found.filter((p) => !p.featured) }
  }, [filter])
  const shown = filter === 'all' && !all ? list.slice(0, FIRST) : list

  const showAll = () => {
    flushSync(() => setAll((expanded = true)))
    // the button is gone: carry on from the first new card
    grid.current?.querySelectorAll('a')[FIRST]?.focus({ preventScroll: true })
  }

  return (
    <section id="projects" className="chapter">
      <div className="container-x">
        <SectionHeading title="Deployed missions">
          Web, mobile, data and automation: work I did for others, my award-winning final-year project, and apps I
          build for myself.
        </SectionHeading>

        <div
          role="group"
          aria-label="Filter projects"
          className="glass mt-10 flex w-fit max-w-full gap-1 overflow-x-auto !rounded-2xl p-1 [scrollbar-width:none]"
        >
          {FILTERS.map((f) => (
            <button
              key={f.id}
              onClick={() => setFilter(f.id)}
              aria-pressed={filter === f.id}
              className={`h-12 shrink-0 rounded-xl px-4 font-display font-medium transition-colors ${
                filter === f.id ? 'bg-brand text-on-brand' : 'text-ink hover:bg-ink/10'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        <AnimatePresence initial={false}>
          <motion.div
            key={filter}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: easeOutExpo }}
            className="mt-12"
          >
            {feature && <Feature {...card(feature)} />}
            <ul ref={grid} className="mt-16 grid gap-x-8 gap-y-16 md:grid-cols-12">
              {shown.map((p, i) => (
                <li key={p.id} className={span(i, shown.length)}>
                  <Card {...card(p)} />
                </li>
              ))}
            </ul>
            {shown.length < list.length && (
              <button onClick={showAll} className="btn mx-auto mt-16 !flex">
                Show {list.length - shown.length} more <ArrowDown size={20} />
              </button>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}
