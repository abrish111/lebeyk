'use client'

import { useEffect, useRef, useState } from 'react'

type Stat = { value: number; label: string }

const STATS: Stat[] = [
  { value: 3468, label: 'Successful Placements' },
  { value: 6, label: 'Global Partnerships' },
  { value: 4379, label: 'Trained Workers' },
  { value: 14, label: 'Years of Experience' },
]

function useCountUp(target: number, start: boolean, duration = 1800) {
  const [count, setCount] = useState(0)
  useEffect(() => {
    if (!start) return
    let frame = 0
    const totalFrames = Math.round(duration / 16)
    const timer = setInterval(() => {
      frame += 1
      const progress = 1 - Math.pow(1 - frame / totalFrames, 3)
      setCount(Math.round(target * progress))
      if (frame >= totalFrames) {
        setCount(target)
        clearInterval(timer)
      }
    }, 16)
    return () => clearInterval(timer)
  }, [target, start, duration])
  return count
}

function StatCard({ stat, start }: { stat: Stat; start: boolean }) {
  const count = useCountUp(stat.value, start)
  return (
    <div className="rounded-2xl border border-border bg-card p-8 text-center shadow-sm">
      <div className="font-serif text-4xl font-bold text-brand md:text-5xl">
        {count.toLocaleString()}
      </div>
      <p className="mt-2 text-sm font-medium text-muted-foreground">
        {stat.label}
      </p>
    </div>
  )
}

export function Stats() {
  const ref = useRef<HTMLDivElement>(null)
  const [start, setStart] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStart(true)
          observer.disconnect()
        }
      },
      { threshold: 0.3 },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <section className="bg-muted/40 pb-20 md:pb-24">
      <div
        ref={ref}
        className="mx-auto grid max-w-7xl gap-6 px-4 sm:grid-cols-2 md:px-6 lg:grid-cols-4"
      >
        {STATS.map((stat) => (
          <StatCard key={stat.label} stat={stat} start={start} />
        ))}
      </div>
    </section>
  )
}
