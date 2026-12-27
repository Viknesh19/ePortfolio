import type { ReactNode } from 'react'

type Props = { title: ReactNode; children?: ReactNode; className?: string }

/** The one display-size line of a section, with an optional sentence under it. */
export function SectionHeading({ title, children, className = '' }: Props) {
  return (
    <header className={`text-halo max-w-[42rem] ${className}`}>
      <h2 className="text-display">{title}</h2>
      {children && <p className="mt-6 max-w-prose text-ink/80">{children}</p>}
    </header>
  )
}
