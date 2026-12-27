import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { projects, skillGroups, toolbelt } from '../../data/profile'
import { easeOutExpo } from '../../lib/motion'
import { scrollBus } from '../../lib/scrollBus'
import { SectionHeading } from '../ui/SectionHeading'

export function Skills() {
  const [active, setActive] = useState(0)

  // the 3D constellation lights the selected node
  useEffect(() => {
    scrollBus.pick = active
    scrollBus.wake()
  }, [active])

  return (
    <section id="skills" className="chapter">
      <div className="container-x">
        <div className="relative">
          <SectionHeading title="A constellation of capabilities" className="lg:max-w-[34rem]">
            Six groups of skills, each with the projects that used them.
          </SectionHeading>

          {/* An accordion on narrow screens. On wide ones the open panel floats beside the list, over
              the constellation. */}
          <ul className="mt-10 lg:w-5/12">
            {skillGroups.map((g, i) => {
              const on = i === active
              return (
                <li key={g.title} className="border-t border-line">
                  <button
                    onClick={(e) => {
                      setActive(i)
                      const row = e.currentTarget
                      requestAnimationFrame(() => row.scrollIntoView({ block: 'nearest' }))
                    }}
                    aria-expanded={on}
                    aria-controls={on ? 'skill-panel' : undefined}
                    className={`text-halo flex h-14 w-full scroll-mt-24 items-center gap-4 text-left font-display text-title font-medium transition-colors ${
                      on ? 'text-ink' : 'text-muted hover:text-ink'
                    }`}
                  >
                    <g.icon size={20} className={on ? 'text-brand' : ''} />
                    {g.title}
                  </button>

                  {on && (
                    <motion.div
                      key={g.title}
                      id="skill-panel"
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, ease: easeOutExpo }}
                      className="glass mb-6 p-6 lg:absolute lg:bottom-0 lg:right-0 lg:mb-0 lg:w-6/12 lg:p-8"
                    >
                      <p className="text-ink">{g.blurb}</p>
                      <ul className="mt-6 grid gap-x-8 gap-y-6 sm:grid-cols-2">
                        {g.skills.map((s) => (
                          <li key={s.name}>
                            <p className="font-medium text-ink">{s.name}</p>
                            <div
                              className="mt-2 h-1 overflow-hidden rounded-full bg-ink/10"
                              role="meter"
                              aria-label={`${s.name}, self-rated`}
                              aria-valuenow={s.level}
                              aria-valuemin={0}
                              aria-valuemax={100}
                            >
                              <motion.div
                                className="h-full origin-left rounded-full bg-ink/60"
                                initial={{ scaleX: 0 }}
                                animate={{ scaleX: s.level / 100 }}
                                transition={{ duration: 0.8, ease: easeOutExpo, delay: 0.1 }}
                              />
                            </div>
                          </li>
                        ))}
                      </ul>
                      <p className="mt-8">
                        Used in{' '}
                        {g.proof.map((id, k) => {
                          const project = projects.find((p) => p.id === id)
                          return (
                            <span key={id}>
                              {k > 0 && (k === g.proof.length - 1 ? ' and ' : ', ')}
                              {project ? (
                                <Link
                                  to={`/projects/${id}`}
                                  className="font-medium text-ink underline decoration-brand decoration-2 underline-offset-4 hover:text-brand"
                                >
                                  {project.name}
                                </Link>
                              ) : (
                                <span className="font-medium text-ink">{id}</span>
                              )}
                            </span>
                          )
                        })}
                      </p>
                    </motion.div>
                  )}
                </li>
              )
            })}
          </ul>
        </div>

        <p className="text-halo mt-16 max-w-[48rem] text-ink/80">
          <span className="font-medium text-ink">Also in the stack:</span> {toolbelt.join(', ')}.
        </p>
      </div>
    </section>
  )
}
