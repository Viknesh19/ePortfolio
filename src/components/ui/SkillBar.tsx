import { motion } from 'framer-motion'
import { EASE } from '../../lib/motion'

export function SkillBar({ name, level }: { name: string; level: number }) {
  return (
    <div>
      <div className="mb-1.5 flex items-center justify-between text-sm">
        <span className="text-ink">{name}</span>
        <span className="font-mono text-accent">{level}%</span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-[hsl(var(--line)/0.16)]">
        <motion.div
          className="h-full rounded-full"
          style={{ background: 'linear-gradient(90deg, hsl(var(--brand)), hsl(var(--accent)))' }}
          initial={{ width: 0 }}
          whileInView={{ width: `${level}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: EASE }}
        />
      </div>
    </div>
  )
}
