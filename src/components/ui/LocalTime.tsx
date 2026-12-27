import { useEffect, useState } from 'react'

const format = () =>
  new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: 'Asia/Kuala_Lumpur' })

/** The time where I am, so a visitor knows whether to expect a quick reply. */
export function LocalTime() {
  const [time, setTime] = useState(format)
  useEffect(() => {
    const t = setInterval(() => setTime(format()), 5000)
    return () => clearInterval(t)
  }, [])
  return <time className="tabular-nums">{time}</time>
}
