import { flushSync } from 'react-dom'
import { Link, useNavigate, type LinkProps } from 'react-router-dom'
import { useReducedMotion } from 'framer-motion'

// A link whose picture grows into the next page: elements named `art` (see Art.tsx) on both sides are
// joined by the browser's own view transition. Plain navigation where that is not supported.
export function MorphLink({ to, onClick, ...rest }: LinkProps) {
  const navigate = useNavigate()
  const reduce = useReducedMotion()
  return (
    <Link
      to={to}
      {...rest}
      onClick={(e) => {
        onClick?.(e)
        const elsewhere = e.metaKey || e.ctrlKey || e.shiftKey || e.altKey
        if (elsewhere || reduce || !document.startViewTransition) return
        e.preventDefault()
        document.startViewTransition(() => flushSync(() => navigate(to, { state: rest.state })))
      }}
    />
  )
}
