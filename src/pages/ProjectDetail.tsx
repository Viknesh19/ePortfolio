import { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, ArrowUpRight, Github } from 'lucide-react'
import { projects } from '../data/profile'
import { scrollBus, track } from '../lib/scrollBus'
import { Art } from '../components/ui/Art'
import { MorphLink } from '../components/ui/MorphLink'
import { Reveal } from '../components/ui/Reveal'
import { SectionHeading } from '../components/ui/SectionHeading'

// Which object the 3D scene shows on a project's page (index in three/shapes.ts); screens otherwise.
const OBJECT: Record<string, number> = { cartip: 7, 'power-platform': 2, 'data-viz': 5 }

export function ProjectDetail() {
  const { id } = useParams()
  const idx = projects.findIndex((p) => p.id === id)
  const p = projects[idx]

  useEffect(() => {
    scrollBus.hold = OBJECT[id ?? ''] ?? 3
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
