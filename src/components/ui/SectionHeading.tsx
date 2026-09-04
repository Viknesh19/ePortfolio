import type { ReactNode } from 'react'
import { Reveal } from './Reveal'

type Props = {
  /** VK//OS module index, e.g. "01" */
  module: string
  /** module codename, e.g. "IDENTITY" */
  code: string
  title: ReactNode
  subtitle?: string
  center?: boolean
}

// Every section is a VK//OS "module" — this header is the OS's named
// section grammar: [ MODULE nn // CODE ] + display title.
export function SectionHeading({ module: mod, code, title, subtitle, center }: Props) {
  return (
    <Reveal className={center ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}>
      <div
        className={`flex items-center gap-3 font-mono text-[0.7rem] tracking-[0.22em] text-brand ${
          center ? 'justify-center' : ''
        }`}
      >
        <span className="text-line/70">[</span>
        MODULE {mod} <span className="text-muted/60">//</span> {code}
        <span className="text-line/70">]</span>
        {!center && (
          <span
            className="h-px flex-1"
            style={{
              background: 'linear-gradient(90deg, hsl(var(--brand) / 0.5), transparent)',
            }}
          />
        )}
      </div>
      <h2 className="mt-4 text-3xl font-semibold uppercase sm:text-4xl md:text-[2.6rem] md:leading-[1.08]">
        {title}
      </h2>
      {subtitle && (
        <p className={`text-halo mt-4 text-[0.95rem] leading-relaxed text-ink/80 ${center ? 'mx-auto' : ''}`}>
          {subtitle}
        </p>
      )}
    </Reveal>
  )
}
