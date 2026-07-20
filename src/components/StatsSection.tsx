'use client'

import { useEffect, useRef } from 'react'

const stats = [
  { value: 240, suffix: '+', label: 'Projects Delivered' },
  { value: 95, suffix: '%', label: 'Client Satisfaction' },
  { value: 10, suffix: '+', label: 'Countries Served' },
  { value: 5, suffix: '+', label: 'Years Experience' },
]

function AnimatedCounter({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            let current = 0
            const increment = Math.ceil(value / 40)
            const timer = setInterval(() => {
              current += increment
              if (current >= value) {
                current = value
                clearInterval(timer)
              }
              el.textContent = current + suffix
            }, 40)
            observer.unobserve(el)
          }
        })
      },
      { threshold: 0.3 }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [value, suffix])

  return <span ref={ref}>0{suffix}</span>
}

export default function StatsSection() {
  return (
    <section className="py-24" style={{ background: '#050505' }}>
      <div className="stats-map-container max-w-[1300px] mx-auto px-5 grid grid-cols-[0.8fr_1.2fr] max-md:grid-cols-1 gap-[50px]">
        <div className="stats-grid-2x2 grid grid-cols-2 gap-[30px_20px] max-md:text-center">
          {stats.map((s, i) => (
            <div key={i}>
              <div className="text-[#bfff00] text-[2rem] font-extrabold">
                <AnimatedCounter value={s.value} suffix={s.suffix} />
              </div>
              <p className="text-[#8a8d93] text-[0.82rem] mt-1">{s.label}</p>
            </div>
          ))}
        </div>

        <div className="relative flex items-center justify-center max-md:hidden">
          <div className="relative w-full h-[200px]">
            <svg viewBox="0 0 400 200" className="w-full h-full opacity-20">
              <circle cx="200" cy="100" r="80" fill="none" stroke="#bfff00" strokeWidth="0.5" strokeDasharray="4 4" />
              <circle cx="200" cy="100" r="50" fill="none" stroke="#00e5ff" strokeWidth="0.5" strokeDasharray="2 4" />
              <circle cx="200" cy="100" r="3" fill="#bfff00" />
              {[
                { x: 120, y: 100 }, { x: 280, y: 100 },
                { x: 200, y: 20 }, { x: 200, y: 180 },
                { x: 140, y: 60 }, { x: 260, y: 60 },
                { x: 140, y: 140 }, { x: 260, y: 140 },
              ].map((p, i) => (
                <g key={i}>
                  <circle cx={p.x} cy={p.y} r="2" fill="#00e5ff" />
                  <line x1="200" y1="100" x2={p.x} y2={p.y} stroke="rgba(191,255,0,0.15)" strokeWidth="0.5" />
                </g>
              ))}
            </svg>
          </div>
        </div>
      </div>
    </section>
  )
}
