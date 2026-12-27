import { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, ArrowUpRight, Github } from 'lucide-react'
import { allSections, projects } from '../data/profile'
import { asset } from '../lib/asset'
import { scrollBus, track } from '../lib/scrollBus'
import { Art } from '../components/ui/Art'
import { MorphLink } from '../components/ui/MorphLink'
import { Reveal } from '../components/ui/Reveal'
import { Screen } from '../components/ui/Screen'
import { SectionHeading } from '../components/ui/SectionHeading'

// The section whose 3D object a project's page borrows; the screens of the projects section otherwise.
const OBJECT: Record<string, string> = {
  cartip: 'mobile',
  'power-platform': 'skills',
  yumearc: 'skills',
  ustime: 'timeline',
  'data-viz': 'systems',
}

export function ProjectDetail() {
  const { id } = useParams()
  const idx = projects.findIndex((p) => p.id === id)
  const p = projects[idx]

  useEffect(() => {
    scrollBus.hold = allSections.findIndex((s) => s.id === (OBJECT[id ?? ''] ?? 'projects'))
    track(window.scrollY)
    return () => {
      scrollBus.hold = null
    }
  }, [id])

  if (!p) {
    return (
      <main id="main" tabIndex={-1} className="chapter min-h-[100svh] outline-none">
        <div className="container-x">
          <SectionHeading title="No project at this address">
            The link may be old. Every project is listed on the home page.
          </SectionHeading>
          <Link to="/" className="btn btn-primary mt-8">
            <ArrowLeft size={20} /> Back to the home page
          </Link>
        </div>
      </main>
    )
  }

  const next = projects[(idx + 1) % projects.length]
  const facts = [
    ['Role', p.role],
    ['Year', p.year],
    ['Category', p.category],
    ['Stack', p.tags.join(', ')],
  ]

  return (
    <main id="main" tabIndex={-1} className="chapter outline-none">
      <div className="container-x">
        <MorphLink
          to="/"
          state={{ from: p.id }}
          className="text-halo -ml-2 mb-6 inline-flex h-12 items-center gap-2 px-2 font-display font-medium hover:text-ink"
        >
          <ArrowLeft size={20} /> All projects
        </MorphLink>
        <header className="text-halo max-w-[44rem] lg:max-w-[58%]">
          <h1 className="text-display">{p.title}</h1>
          <p className="mt-6 max-w-prose text-ink/80">{p.description}</p>
        </header>

        <Art key={p.id} id={p.id} alt="" eager morph className="mt-16 aspect-[4/3] rounded-3xl lg:aspect-auto lg:h-[40rem]" />

        {/* facts float over the lower edge of the picture */}
        <dl className="glass relative mx-4 -mt-16 grid gap-6 p-6 sm:grid-cols-2 lg:mx-8 lg:grid-cols-4 lg:gap-8 lg:p-8">
          {facts.map(([k, v]) => (
            <div key={k}>
              <dt className="text-label">{k}</dt>
              <dd className="mt-1 font-medium text-ink">{v}</dd>
            </div>
          ))}
        </dl>

        <div className="text-halo mt-24 grid gap-16 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-7">
            <h2 className="text-title">What it does</h2>
            <ul className="mt-6">
              {p.highlights.map((h) => (
                <li key={h} className="border-t border-line py-6 text-ink">
                  {h}
                </li>
              ))}
            </ul>
            {(p.links?.github || p.links?.live) && (
              <div className="mt-8 flex flex-wrap gap-4">
                {p.links.live && (
                  <a href={p.links.live} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                    Open the live site <ArrowUpRight size={20} />
                  </a>
                )}
                {p.links.github && (
                  <a href={p.links.github} target="_blank" rel="noopener noreferrer" className="btn">
                    <Github size={20} /> GitHub
                  </a>
                )}
              </div>
            )}
          </div>
          {p.impact && (
            <Reveal className="lg:col-span-4 lg:col-start-9">
              <div className="glass p-6 lg:p-8">
                <h2 className="text-title">Outcome</h2>
                <p className="mt-4 text-ink">{p.impact}</p>
              </div>
            </Reveal>
          )}
        </div>

        {p.screens && (
          <section aria-labelledby="screens" className="mt-24">
            <h2 id="screens" className="text-halo text-title">
              On screen
            </h2>
            <p className="text-halo mt-2 max-w-prose">
              The real app, running on sample data. Open a screen to see it full size.
            </p>
            {/* a row to swipe through on phones; from md up phones stand three across, and a desktop
                screen takes the full width, half of it, or shares the row with a phone. The padding is room for
                the shadows, which a scrolling row cuts off. */}
            <ul className="-mx-[var(--gutter)] -mb-24 flex snap-x scroll-px-[var(--gutter)] items-center gap-4 overflow-x-auto px-[var(--gutter)] pb-24 pt-8 [scrollbar-width:none] md:m-0 md:grid md:grid-cols-6 md:gap-8 md:overflow-visible md:px-0 md:pb-0">
              {p.screens.map((s, i, list) => (
                <li
                  key={s.alt}
                  className={`shrink-0 snap-start ${
                    s.phone
                      ? 'w-64 md:col-span-2 md:mx-auto md:w-full md:max-w-[17rem]'
                      : `w-[80vw] md:w-auto ${i ? 'md:col-span-3' : list.some((x) => x.phone) ? 'md:col-span-4' : 'md:col-span-6'}`
                  }`}
                >
                  <a
                    href={asset(`img/screens/${p.id}-${i + 1}.webp`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block transition-transform duration-300 ease-out active:scale-[0.99]"
                  >
                    <Screen id={p.id} n={i + 1} {...s} />
                  </a>
                </li>
              ))}
            </ul>
          </section>
        )}

        <Link
          to={`/projects/${next.id}`}
          className="glass group mt-24 flex items-center justify-between gap-6 p-6 lg:p-8"
        >
          <span>
            <span className="text-label">Next project</span>
            <span className="mt-1 block font-display text-title font-semibold text-ink">{next.title}</span>
          </span>
          <ArrowRight
            size={24}
            className="shrink-0 transition-transform duration-300 ease-out group-hover:translate-x-1 group-hover:text-brand"
          />
        </Link>
      </div>
    </main>
  )
}
