'use client'

import { useEffect, useRef } from 'react'

interface Seg { x1: number; y1: number; x2: number; y2: number; color: string; alpha: number }
interface NodeLabel { x: number; y: number; w: number; h: number; label: string; color: string; alpha: number }

export default function WebsiteLayoutParticles() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let animId = 0
    let segments: Seg[] = []
    let labels: NodeLabel[] = []

    function resize() {
      if (!canvas) return
      const w = canvas.clientWidth || 300
      const h = canvas.clientHeight || 300
      const dpr = Math.min(window.devicePixelRatio, 2)
      canvas.width = w * dpr
      canvas.height = h * dpr
      ctx!.scale(dpr, dpr)
      buildScene(w, h)
    }

    function addSeg(x1: number, y1: number, x2: number, y2: number, color: string, alpha = 0.7) {
      segments.push({ x1, y1, x2, y2, color, alpha })
    }

    function rect(x: number, y: number, rw: number, rh: number, color: string, alpha: number) {
      addSeg(x, y, x + rw, y, color, alpha)
      addSeg(x + rw, y, x + rw, y + rh, color, alpha)
      addSeg(x + rw, y + rh, x, y + rh, color, alpha)
      addSeg(x, y + rh, x, y, color, alpha)
    }

    function chip(x: number, y: number, rw: number, rh: number, color: string, alpha: number, label: string) {
      rect(x, y, rw, rh, color, alpha)
      addSeg(x + 4, y + 4, x + rw - 4, y + 4, color, alpha * 0.6)
      labels.push({ x, y, w: rw, h: rh, label, color, alpha })
    }

    function buildScene(w: number, h: number) {
      segments = []
      labels = []
      const pad = 12
      const left = pad
      const right = w - pad
      const top = pad
      const bottom = h - pad

      addSeg(left, top, left, bottom, '#ffffff', 0.45)
      addSeg(right, top, right, bottom, '#ffffff', 0.45)
      addSeg(left, top, right, top, '#ffffff', 0.3)
      addSeg(left, bottom, right, bottom, '#ffffff', 0.3)

      const cw = right - left
      const ch = bottom - top

      // Title bar dots
      const tlY = top + 16
      const dotC = ['#ff5f56', '#ffbd2e', '#27c93f']
      for (let i = 0; i < 3; i++) {
        const dx = left + 8 + i * 14
        addSeg(dx, tlY, dx + 1, tlY, dotC[i], 0.8)
      }

      // Nav bar
      const navY = top + ch * 0.12
      addSeg(left + 8, navY, left + cw * 0.25, navY, '#5dade2', 0.5)

      // Hero block
      const hx = left + cw * 0.04
      const hy = top + ch * 0.2
      const hw = cw * 0.52
      const hh = ch * 0.38
      chip(hx, hy, hw, hh, '#00e5ff', 0.5, 'Hero')

      // Hero text lines
      for (let i = 0; i < 4; i++) {
        const ty = hy + hh * 0.15 + i * hh * 0.18
        const tw = [hw * 0.7, hw * 0.5, hw * 0.6, hw * 0.3][i]
        addSeg(hx + hw * 0.08, ty, hx + hw * 0.08 + tw, ty, '#58d1ff', 0.3)
      }

      // Side panel
      const sx = hx + hw + cw * 0.03
      const sw = cw - hw - cw * 0.07
      chip(sx, hy, sw, hh, '#a855f7', 0.45, 'Sidebar')

      // Content sections
      const secY = hy + hh + ch * 0.04
      const secW = cw * 0.44
      const secH = ch * 0.16
      chip(left + cw * 0.04, secY, secW, secH, '#f59e0b', 0.45, 'Content')
      chip(left + cw * 0.52, secY, secW, secH, '#bfff00', 0.45, 'Content')

      // Footer
      const footY = bottom - 10
      addSeg(left + cw * 0.15, footY, left + cw * 0.85, footY, '#ef4444', 0.3)
    }

    function animate() {
      if (!canvas) return
      const w = canvas.clientWidth
      const h = canvas.clientHeight
      if (w === 0 || h === 0) { animId = requestAnimationFrame(animate); return }
      ctx!.clearRect(0, 0, w, h)

      const offset = (performance.now() * 0.08) % 60

      for (const seg of segments) {
        const len = Math.sqrt((seg.x2 - seg.x1) ** 2 + (seg.y2 - seg.y1) ** 2)
        if (len < 2) {
          ctx!.beginPath()
          ctx!.arc(seg.x1, seg.y1, 2.5, 0, Math.PI * 2)
          ctx!.fillStyle = seg.color
          ctx!.globalAlpha = seg.alpha
          ctx!.fill()
          continue
        }
        ctx!.beginPath()
        ctx!.moveTo(seg.x1, seg.y1)
        ctx!.lineTo(seg.x2, seg.y2)
        ctx!.strokeStyle = seg.color
        ctx!.globalAlpha = seg.alpha
        ctx!.lineWidth = 2
        ctx!.setLineDash([5, 8])
        ctx!.lineDashOffset = -offset
        ctx!.stroke()
      }

      const fontSize = Math.max(7, Math.min(10, w * 0.035))
      ctx!.font = `600 ${fontSize}px Manrope, sans-serif`
      ctx!.textAlign = 'center'
      ctx!.textBaseline = 'middle'
      for (const l of labels) {
        ctx!.fillStyle = l.color
        ctx!.globalAlpha = l.alpha * 0.9
        ctx!.fillText(l.label, l.x + l.w / 2, l.y + l.h / 2 + 2)
      }

      ctx!.setLineDash([])
      ctx!.lineDashOffset = 0
      ctx!.globalAlpha = 1
      animId = requestAnimationFrame(animate)
    }

    resize()
    animate()
    window.addEventListener('resize', resize)

    return () => {
      cancelAnimationFrame(animId)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      style={{
        width: '100%',
        height: '100%',
        display: 'block',
        background: 'transparent',
      }}
    />
  )
}
