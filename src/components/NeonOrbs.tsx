'use client'

import { useEffect, useRef } from 'react'

interface Orb { x: number; y: number; r: number; vx: number; vy: number; color: string; hue: number }

export default function NeonOrbs() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let animId = 0
    let orbs: Orb[] = []

    function resize() {
      if (!canvas) return
      const w = canvas.clientWidth || 300
      const h = canvas.clientHeight || 300
      const dpr = Math.min(window.devicePixelRatio, 2)
      canvas.width = w * dpr
      canvas.height = h * dpr
      ctx!.scale(dpr, dpr)
      buildOrbs(w, h)
    }

    function buildOrbs(w: number, h: number) {
      orbs = []
      const colors = ['#bfff00', '#00e5ff', '#a855f7', '#f59e0b', '#5dade2', '#27c93f']
      for (let i = 0; i < 12; i++) {
        const angle = Math.random() * Math.PI * 2
        const speed = 0.2 + Math.random() * 0.5
        orbs.push({
          x: Math.random() * w,
          y: Math.random() * h,
          r: 8 + Math.random() * 25,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          color: colors[i % colors.length],
          hue: Math.random() * Math.PI * 2,
        })
      }
    }

    function animate() {
      if (!canvas) return
      const w = canvas.clientWidth
      const h = canvas.clientHeight
      if (w === 0 || h === 0) { animId = requestAnimationFrame(animate); return }
      ctx!.clearRect(0, 0, w, h)

      const time = performance.now() * 0.001

      for (let i = 0; i < orbs.length; i++) {
        const o = orbs[i]
        o.x += o.vx
        o.y += o.vy
        if (o.x < -o.r || o.x > w + o.r) o.vx *= -1
        if (o.y < -o.r || o.y > h + o.r) o.vy *= -1
        o.hue += 0.01

        const pulse = 0.6 + 0.4 * Math.sin(time * 1.5 + i)

        // Outer glow
        const grad = ctx!.createRadialGradient(o.x, o.y, 0, o.x, o.y, o.r * 2)
        grad.addColorStop(0, o.color)
        grad.addColorStop(1, 'transparent')
        ctx!.beginPath()
        ctx!.arc(o.x, o.y, o.r * 2, 0, Math.PI * 2)
        ctx!.fillStyle = grad
        ctx!.globalAlpha = 0.08 * pulse
        ctx!.fill()

        // Inner orb
        ctx!.beginPath()
        ctx!.arc(o.x, o.y, o.r * 0.4, 0, Math.PI * 2)
        ctx!.fillStyle = o.color
        ctx!.globalAlpha = 0.5 * pulse
        ctx!.fill()

        // Ring
        ctx!.beginPath()
        ctx!.arc(o.x, o.y, o.r * 0.7, 0, Math.PI * 2)
        ctx!.strokeStyle = o.color
        ctx!.globalAlpha = 0.25 * pulse
        ctx!.lineWidth = 1
        ctx!.setLineDash([3, 5])
        ctx!.lineDashOffset = -time * 20 + i * 10
        ctx!.stroke()
      }

      // Connections
      ctx!.setLineDash([])
      for (let i = 0; i < orbs.length; i++) {
        for (let j = i + 1; j < orbs.length; j++) {
          const dx = orbs[i].x - orbs[j].x
          const dy = orbs[i].y - orbs[j].y
          const dist = Math.sqrt(dx * dx + dy * dy)
          if (dist < 150) {
            const alpha = (1 - dist / 150) * 0.15
            ctx!.beginPath()
            ctx!.moveTo(orbs[i].x, orbs[i].y)
            ctx!.lineTo(orbs[j].x, orbs[j].y)
            ctx!.strokeStyle = orbs[i].color
            ctx!.globalAlpha = alpha
            ctx!.lineWidth = 0.6
            ctx!.stroke()
          }
        }
      }

      ctx!.globalAlpha = 1
      animId = requestAnimationFrame(animate)
    }

    resize()
    animate()
    window.addEventListener('resize', resize)

    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      style={{ width: '100%', height: '100%', display: 'block', background: 'transparent' }}
    />
  )
}
