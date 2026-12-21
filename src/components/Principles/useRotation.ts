import { useEffect, useState } from 'react'

/** Avança o índice a cada `intervalMs` enquanto `running` for verdadeiro. */
export function useRotation(length: number, intervalMs: number, running: boolean) {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    if (!running || length < 2) return
    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % length)
    }, intervalMs)
    return () => window.clearInterval(timer)
  }, [length, intervalMs, running])

  return [index, setIndex] as const
}
