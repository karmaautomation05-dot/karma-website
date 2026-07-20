'use client'

import { useEffect, useRef } from 'react'

interface Stream { x: number; speed: number; length: number; alpha: number }

export default function DataStream() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let animId = 0
    let streams: Stream[] = []

    function resize() {
      if (!canvas) return
      const w = canvas.clientWidth || 300
      const h = canvas.clientHeight || 300
      const dpr = Math.min(window.devicePixelRatio, 2)
      canvas.width = w * dpr
      canvas.height = h * dpr
      ctx!.scale(dpr, dpr)
      buildStreams(w, h)
    }

    function buildStreams(w: number, h: number) {
      streams = []
      for (let i = 0; i < 18; i++) {
        streams.push({
          x: Math.random() * w,
          speed: 1 + Math.random() * 2.5,
          length: 30 + Math.random() * 80,
          alpha: 0.15 + Math.random() * 0.35,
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

      // Horizontal guide lines
      ctx!.lineWidth = 0.5
      ctx!.setLineDash([])
      for (let i = 0; i < 8; i++) {
        const y = (h / 9) * (i + 1)
        ctx!.beginPath()
        ctx!.moveTo(0, y)
        ctx!.lineTo(w, y)
        ctx!.strokeStyle = '#5dade2'
        ctx!.globalAlpha = 0.06
        ctx!.stroke()
      }

      // Vertical guide lines
      for (let i = 0; i < 12; i++) {
        const x = (w / 13) * (i + 1)
        ctx!.beginPath()
        ctx!.moveTo(x, 0)
        ctx!.lineTo(x, h)
        ctx!.strokeStyle = '#5dade2'
        ctx!.globalAlpha = 0.06
        ctx!.stroke()
      }

      // Streaming data lines
      for (const s of streams) {
        const headY = (s.x * 3 + time * s.speed * 60) % (h + s.length * 2) - s.length
        const grad = ctx!.createLinearGradient(s.x, headY, s.x, headY + s.length)
        grad.addColorStop(0, '#5dade2')
        grad.addColorStop(1, 'transparent')

        ctx!.beginPath()
        ctx!.moveTo(s.x, headY)
        ctx!.lineTo(s.x, headY + s.length)
        ctx!.strokeStyle = grad
        ctx!.globalAlpha = s.alpha
        ctx!.lineWidth = 1.5
        ctx!.setLineDash([])
        ctx!.stroke()

        // Head dot
        ctx!.beginPath()
        ctx!.arc(s.x, headY, 2, 0, Math.PI * 2)
        ctx!.fillStyle = '#5dade2'
        ctx!.globalAlpha = s.alpha * 1.5
        ctx!.fill()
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
