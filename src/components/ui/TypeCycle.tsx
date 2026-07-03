import { useEffect, useState } from 'react'
import { useReducedMotion } from 'framer-motion'

export function TypeCycle({ words }: { words: string[] }) {
  const reduce = useReducedMotion()
  const [i, setI] = useState(0)
  const [text, setText] = useState('')
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    if (reduce) {
      setText(words[0])
      return
    }
    const word = words[i]
    let t: ReturnType<typeof setTimeout>
    if (!deleting && text.length < word.length) {
      t = setTimeout(() => setText(word.slice(0, text.length + 1)), 70)
    } else if (!deleting && text.length === word.length) {
      t = setTimeout(() => setDeleting(true), 1500)
    } else if (deleting && text.length > 0) {
      t = setTimeout(() => setText(word.slice(0, text.length - 1)), 35)
    } else {
      t = setTimeout(() => {
        setDeleting(false)
        setI((prev) => (prev + 1) % words.length)
      }, 300)
    }
    return () => clearTimeout(t)
  }, [text, deleting, i, words, reduce])

  return (
    <span className="font-mono">
      <span className="text-gradient font-medium">{text}</span>
      <span className="ml-0.5 inline-block w-[1px] animate-pulse bg-brand align-middle text-brand">
        |
      </span>
    </span>
  )
}
