'use client'

import { useEffect, useRef } from 'react'

interface Dot { x: number; y: number; row: number; col: number }

export default function CyberGrid() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let animId = 0
    let dots: Dot[] = []

    function resize() {
      if (!canvas) return
      const w = canvas.clientWidth || 300
      const h = canvas.clientHeight || 300
      const dpr = Math.min(window.devicePixelRatio, 2)
      canvas.width = w * dpr
      canvas.height = h * dpr
      ctx!.scale(dpr, dpr)
      buildGrid(w, h)
    }

    function buildGrid(w: number, h: number) {
      dots = []
      const cols = 20
      const rows = 12
      const gapX = w / (cols + 1)
      const gapY = h / (rows + 1)
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          dots.push({ x: gapX * (c + 1), y: gapY * (r + 1), row: r, col: c })
        }
      }
    }

    function animate() {
      if (!canvas) return
      const w = canvas.clientWidth
      const h = canvas.clientHeight
      if (w === 0 || h === 0) { animId = requestAnimationFrame(animate); return }
      ctx!.clearRect(0, 0, w, h)

      const time = performance.now() * 0.001
      const cols = 20
      const waveX = (time * 40) % (w + 200) - 100

      // Draw horizontal lines
      ctx!.lineWidth = 0.8
      ctx!.setLineDash([])
      for (let r = 0; r < 12; r++) {
        const y = dots[r * cols]?.y
        if (!y) continue
        ctx!.beginPath()
        ctx!.moveTo(0, y)
        ctx!.lineTo(w, y)
        ctx!.strokeStyle = '#bfff00'
        ctx!.globalAlpha = 0.08
        ctx!.stroke()
      }

      // Draw vertical lines
      for (let c = 0; c < cols; c++) {
        const x = dots[c]?.x
        if (!x) continue
        ctx!.beginPath()
        ctx!.moveTo(x, 0)
        ctx!.lineTo(x, h)
        ctx!.strokeStyle = '#bfff00'
        ctx!.globalAlpha = 0.08
        ctx!.stroke()
      }

      // Draw dots and highlight wave
      for (const d of dots) {
        const dist = Math.abs(d.x - waveX)
        const glow = dist < 80 ? (1 - dist / 80) : 0
        const pulse = 0.3 + 0.2 * Math.sin(time * 2 + d.row * 0.5 + d.col * 0.3)

        ctx!.beginPath()
        ctx!.arc(d.x, d.y, 1.5 + glow * 2, 0, Math.PI * 2)
        ctx!.fillStyle = glow > 0.1 ? '#bfff00' : '#00e5ff'
        ctx!.globalAlpha = pulse + glow * 0.7
        ctx!.fill()

        if (glow > 0.3) {
          ctx!.beginPath()
          ctx!.arc(d.x, d.y, 4 + glow * 3, 0, Math.PI * 2)
          ctx!.fillStyle = '#bfff00'
          ctx!.globalAlpha = glow * 0.15
          ctx!.fill()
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
