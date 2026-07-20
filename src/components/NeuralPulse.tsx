'use client'

import { useEffect, useRef } from 'react'

interface Node { x: number; y: number; vx: number; vy: number }

export default function NeuralPulse() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let animId = 0
    let nodes: Node[] = []

    function resize() {
      if (!canvas) return
      const w = canvas.clientWidth || 300
      const h = canvas.clientHeight || 300
      const dpr = Math.min(window.devicePixelRatio, 2)
      canvas.width = w * dpr
      canvas.height = h * dpr
      ctx!.scale(dpr, dpr)
      buildNodes(w, h)
    }

    function buildNodes(w: number, h: number) {
      nodes = []
      for (let i = 0; i < 35; i++) {
        const angle = Math.random() * Math.PI * 2
        const speed = 0.15 + Math.random() * 0.3
        nodes.push({
          x: Math.random() * w,
          y: Math.random() * h,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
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

      for (const n of nodes) {
        n.x += n.vx
        n.y += n.vy
        if (n.x < -10 || n.x > w + 10) n.vx *= -1
        if (n.y < -10 || n.y > h + 10) n.vy *= -1
      }

      // Draw connections
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x
          const dy = nodes[i].y - nodes[j].y
          const dist = Math.sqrt(dx * dx + dy * dy)
          if (dist < 120) {
            const alpha = (1 - dist / 120) * 0.3
            ctx!.beginPath()
            ctx!.moveTo(nodes[i].x, nodes[i].y)
            ctx!.lineTo(nodes[j].x, nodes[j].y)
            ctx!.strokeStyle = '#00e5ff'
            ctx!.globalAlpha = alpha
            ctx!.lineWidth = 0.8
            ctx!.setLineDash([4, 6])
            ctx!.lineDashOffset = -time * 30
            ctx!.stroke()
          }
        }
      }

      // Draw nodes
      ctx!.setLineDash([])
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i]
        const pulse = 0.4 + 0.3 * Math.sin(time * 2 + i)

        ctx!.beginPath()
        ctx!.arc(n.x, n.y, 3, 0, Math.PI * 2)
        ctx!.fillStyle = '#00e5ff'
        ctx!.globalAlpha = pulse
        ctx!.fill()

        ctx!.beginPath()
        ctx!.arc(n.x, n.y, 6, 0, Math.PI * 2)
        ctx!.fillStyle = '#00e5ff'
        ctx!.globalAlpha = pulse * 0.15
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
