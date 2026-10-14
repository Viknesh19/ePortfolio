import { useEffect, useMemo, useState, type ReactNode } from 'react'
import { useReducedMotion } from 'framer-motion'

type Lang = 'python' | 'ts' | 'sql' | 'dart'

const KEYWORDS: Record<Lang, RegExp> = {
  python: /\b(import|from|def|return|if|elif|else|for|while|class|with|as|lambda|None|True|False|async|await)\b/,
  ts: /\b(const|let|var|function|return|if|else|for|while|class|export|import|async|await|new|throw|typeof|interface|type|extends)\b/,
  sql: /\b(SELECT|FROM|JOIN|ON|WHERE|GROUP BY|ORDER BY|LIMIT|AS|COUNT|SUM|ROUND|NOW|INTERVAL|DESC|ASC|AND|OR|INSERT|UPDATE|DELETE)\b/i,
  dart: /\b(import|final|const|var|void|class|extends|return|if|else|for|while|async|await|Future|new|this)\b/,
}

const COMMENT: Record<Lang, RegExp> = {
  python: /^#/,
  ts: /^\/\//,
  sql: /^--/,
  dart: /^\/\//,
}

// Minimal tokenizer — good enough for showcase snippets, zero dependencies.
function tokenizeLine(line: string, lang: Lang): ReactNode[] {
  const out: ReactNode[] = []
  const pattern =
    /("[^"]*"|'[^']*'|#.*$|\/\/.*$|--.*$|\b\d+(?:\.\d+)?\b|[A-Za-z_][A-Za-z0-9_]*|\s+|.)/g
  let match: RegExpExecArray | null
  let inComment = false
  let key = 0

  while ((match = pattern.exec(line)) !== null) {
    const tok = match[0]
    if (inComment) {
      out.push(
        <span key={key++} className="text-muted/50 italic">
          {tok}
        </span>,
      )
      continue
    }
    if (COMMENT[lang].test(tok)) {
      inComment = true
      out.push(
        <span key={key++} className="text-muted/50 italic">
          {tok}
        </span>,
      )
    } else if (/^["']/.test(tok)) {
      out.push(
        <span key={key++} className="text-accent">
          {tok}
        </span>,
      )
    } else if (/^\d/.test(tok)) {
      out.push(
        <span key={key++} className="text-hot/90">
          {tok}
        </span>,
      )
    } else if (KEYWORDS[lang].test(tok)) {
      out.push(
        <span key={key++} className="text-brand">
          {tok}
        </span>,
      )
    } else if (/^[A-Za-z_]/.test(tok) && line[pattern.lastIndex] === '(') {
      out.push(
        <span key={key++} className="text-brand2">
          {tok}
        </span>,
      )
    } else {
      out.push(<span key={key++}>{tok}</span>)
    }
  }
  return out
}

type Props = {
  code: string
  lang: Lang
  /** chars per second while typing */
  speed?: number
}

export function CodeBlock({ code, lang, speed = 240 }: Props) {
  const reduce = useReducedMotion()
  const [chars, setChars] = useState(reduce ? code.length : 0)

  useEffect(() => {
    if (reduce) {
      setChars(code.length)
      return
    }
    setChars(0)
    let raf = 0
    const start = performance.now()
    const tick = (t: number) => {
      const n = Math.min(Math.floor(((t - start) / 1000) * speed), code.length)
      setChars(n)
      if (n < code.length) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [code, speed, reduce])

  const visible = code.slice(0, chars)
  const lines = useMemo(() => visible.split('\n'), [visible])
  const done = chars >= code.length

  return (
    <pre className="overflow-x-auto p-4 font-mono text-[0.78rem] leading-[1.65] text-ink/90 sm:p-5 sm:text-[0.8rem]">
      <code>
        {lines.map((line, i) => (
          <div key={i} className="flex">
            <span className="mr-4 w-5 shrink-0 select-none text-right text-muted/35">{i + 1}</span>
            <span className="whitespace-pre">{tokenizeLine(line, lang)}</span>
            {i === lines.length - 1 && !done && (
              <span className="animate-blink text-brand">▌</span>
            )}
          </div>
        ))}
      </code>
    </pre>
  )
}
