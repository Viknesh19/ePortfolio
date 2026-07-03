import { motion } from 'framer-motion'
import { skillGroups, toolbelt } from '../../data/profile'
import { fadeUp, staggerContainer, viewportOnce } from '../../lib/motion'
import { SectionHeading } from '../ui/SectionHeading'
import { SkillBar } from '../ui/SkillBar'

export function Skills() {
  return (
    <section id="skills" className="scroll-mt-24 py-20 sm:py-28">
      <div className="container-x">
        <SectionHeading
          kicker="// skills"
          center
          title={
            <>
              A <span className="text-gradient">full-stack</span> toolkit
            </>
          }
          subtitle="From front-end interfaces to backend APIs, mobile apps, data, and automation - here is where I spend my time."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3"
        >
          {skillGroups.map((g) => (
            <motion.article
              key={g.title}
              variants={fadeUp}
              whileHover={{ y: -6 }}
              transition={{ type: 'spring', stiffness: 300, damping: 24 }}
              className="panel p-6"
            >
              <div className="flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand/12 text-brand ring-1 ring-brand/20">
                  <g.icon size={22} />
                </span>
                <div>
                  <h3 className="font-display text-lg font-semibold text-ink">{g.title}</h3>
                  <p className="text-xs text-muted">{g.blurb}</p>
                </div>
              </div>

              <div className="mt-5 space-y-3.5">
                {g.skills.map((s) => (
                  <SkillBar key={s.name} name={s.name} level={s.level} />
                ))}
              </div>
            </motion.article>
          ))}
        </motion.div>

        {/* tool marquee */}
        <div
          className="relative mt-12 overflow-hidden py-2"
          style={{
            maskImage: 'linear-gradient(90deg, transparent, black 10%, black 90%, transparent)',
            WebkitMaskImage: 'linear-gradient(90deg, transparent, black 10%, black 90%, transparent)',
          }}
        >
          <div className="flex w-max animate-marquee gap-3">
            {[...toolbelt, ...toolbelt].map((t, i) => (
              <span key={`${t}-${i}`} className="tag whitespace-nowrap font-mono">
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
