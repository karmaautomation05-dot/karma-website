'use client'

import { useEffect, useRef } from 'react'

interface Particle {
  x: number; y: number; vx: number; vy: number; size: number; alpha: number; life: number
}

interface Props {
  type: 'web' | 'ai' | 'system'
}

function sparkColor(type: Props['type']): string {
  switch (type) {
    case 'web': return '#bfff00'
    case 'ai': return '#00e5ff'
    case 'system': return '#bfff00'
  }
}

export default function ParticleCanvas({ type }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let animId = 0
    let particles: Particle[] = []
    const color = sparkColor(type)
    const isAi = type === 'ai'
    const isSystem = type === 'system'

    function resize() {
      if (!canvas) return
      const w = canvas.clientWidth || 300
      const h = canvas.clientHeight || 300
      const dpr = Math.min(window.devicePixelRatio, 2)
      canvas.width = w * dpr
      canvas.height = h * dpr
      ctx!.scale(dpr, dpr)
    }
    resize()
    window.addEventListener('resize', resize)

    function spawn() {
      if (!canvas) return
      const w = canvas.clientWidth
      const h = canvas.clientHeight
      for (let i = 0; i < 2; i++) {
        if (particles.length >= 60) break
        const angle = Math.random() * Math.PI * 2
        const speed = 0.2 + Math.random() * 0.5
        particles.push({
          x: Math.random() * w,
          y: Math.random() * h,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          size: 1 + Math.random() * 2.5,
          alpha: 0.2 + Math.random() * 0.5,
          life: 0,
        })
      }
    }

    function drawConnections() {
      if (!canvas) return
      const w = canvas.clientWidth
      const h = canvas.clientHeight
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x
          const dy = particles[i].y - particles[j].y
          const dist = Math.sqrt(dx * dx + dy * dy)
          const maxDist = isSystem ? 100 : isAi ? 80 : 60
          if (dist < maxDist) {
            const alpha = (1 - dist / maxDist) * 0.25
            ctx!.beginPath()
            ctx!.moveTo(particles[i].x, particles[i].y)
            ctx!.lineTo(particles[j].x, particles[j].y)
            ctx!.strokeStyle = color
            ctx!.globalAlpha = alpha
            ctx!.lineWidth = 0.5
            ctx!.stroke()
          }
        }
      }
      ctx!.globalAlpha = 1
    }

    function animate() {
      if (!canvas) return
      const w = canvas.clientWidth
      const h = canvas.clientHeight
      ctx!.clearRect(0, 0, w, h)

      spawn()

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i]
        p.x += p.vx
        p.y += p.vy
        p.life++

        if (isAi) {
          p.vx += (Math.random() - 0.5) * 0.04
          p.vy += (Math.random() - 0.5) * 0.04
          const maxSpeed = 0.8
          const spd = Math.sqrt(p.vx * p.vx + p.vy * p.vy)
          if (spd > maxSpeed) { p.vx = (p.vx / spd) * maxSpeed; p.vy = (p.vy / spd) * maxSpeed }
        }

        if (isSystem) {
          const cx = w / 2, cy = h / 2
          const dx = p.x - cx, dy = p.y - cy
          const dist = Math.sqrt(dx * dx + dy * dy)
          if (dist > 0) {
            const grav = 0.002
            p.vx -= (dx / dist) * grav
            p.vy -= (dy / dist) * grav
          }
        }

        if (p.x < -20 || p.x > w + 20 || p.y < -20 || p.y > h + 20 || p.life > 400) {
          particles.splice(i, 1)
          continue
        }

        ctx!.beginPath()
        ctx!.arc(p.x, p.y, p.size, 0, Math.PI * 2)
        ctx!.fillStyle = color
        ctx!.globalAlpha = p.alpha * Math.min(1, p.life / 30)
        ctx!.fill()
      }

      ctx!.globalAlpha = 1
      drawConnections()
      ctx!.globalAlpha = 1

      animId = requestAnimationFrame(animate)
    }
    animate()

    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('resize', resize)
    }
  }, [type])

  return (
    <canvas
      ref={canvasRef}
      style={{
        width: '100%',
        height: '100%',
        display: 'block',
        borderRadius: 'inherit',
        background: 'transparent',
      }}
    />
  )
}
