import type { ReactNode } from 'react'
import { Reveal } from './Reveal'

type Props = {
  kicker: string
  title: ReactNode
  subtitle?: string
  center?: boolean
}

export function SectionHeading({ kicker, title, subtitle, center }: Props) {
  return (
    <Reveal className={center ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}>
      <span className="chip">{kicker}</span>
      <h2 className="mt-4 text-3xl font-semibold sm:text-4xl md:text-[2.75rem] md:leading-[1.1]">
        {title}
      </h2>
      {subtitle && (
        <p className={`mt-4 text-base leading-relaxed text-muted ${center ? 'mx-auto' : ''}`}>
          {subtitle}
        </p>
      )}
    </Reveal>
  )
}
