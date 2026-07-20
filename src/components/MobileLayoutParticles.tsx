'use client'

import { useEffect, useRef } from 'react'

interface Segment { x1: number; y1: number; x2: number; y2: number; color: string; alpha: number }

export default function MobileLayoutParticles() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let animId = 0
    let segments: Segment[] = []
    let iconSegs: Segment[] = []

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

    function addIcon(x1: number, y1: number, x2: number, y2: number, color: string, alpha = 0.7) {
      iconSegs.push({ x1, y1, x2, y2, color, alpha })
    }

    function rect(x: number, y: number, rw: number, rh: number, color: string, alpha = 0.5) {
      addSeg(x, y, x + rw, y, color, alpha)
      addSeg(x + rw, y, x + rw, y + rh, color, alpha)
      addSeg(x + rw, y + rh, x, y + rh, color, alpha)
      addSeg(x, y + rh, x, y, color, alpha)
    }

    function iconRect(x: number, y: number, rw: number, rh: number, color: string, alpha = 0.6) {
      addIcon(x, y, x + rw, y, color, alpha)
      addIcon(x + rw, y, x + rw, y + rh, color, alpha)
      addIcon(x + rw, y + rh, x, y + rh, color, alpha)
      addIcon(x, y + rh, x, y, color, alpha)
    }

    function iconPhone(cx: number, cy: number, s: number, color: string) {
      iconRect(cx - s * 0.25, cy - s * 0.45, s * 0.5, s * 0.9, color, 0.6)
      addIcon(cx - s * 0.04, cy - s * 0.42, cx + s * 0.04, cy - s * 0.42, color, 0.5)
      // Screen
      iconRect(cx - s * 0.2, cy - s * 0.35, s * 0.4, s * 0.6, color, 0.2)
      // Home button
      addIcon(cx - s * 0.04, cy + s * 0.38, cx + s * 0.04, cy + s * 0.38, color, 0.4)
    }

    function iconStore(cx: number, cy: number, s: number, color: string) {
      addIcon(cx - s * 0.15, cy - s * 0.25, cx - s * 0.15, cy + s * 0.25, color, 0.6)
      addIcon(cx + s * 0.15, cy - s * 0.25, cx + s * 0.15, cy + s * 0.25, color, 0.6)
      addIcon(cx - s * 0.15, cy - s * 0.25, cx + s * 0.15, cy - s * 0.25, color, 0.6)
      addIcon(cx - s * 0.15, cy + s * 0.25, cx + s * 0.15, cy + s * 0.25, color, 0.6)
      // A letter
      addIcon(cx - s * 0.04, cy - s * 0.15, cx, cy + s * 0.15, color, 0.5)
      addIcon(cx + s * 0.04, cy - s * 0.15, cx, cy + s * 0.15, color, 0.5)
      addIcon(cx - s * 0.08, cy - s * 0.02, cx + s * 0.08, cy - s * 0.02, color, 0.5)
    }

    function iconCross(cx: number, cy: number, s: number, color: string) {
      addIcon(cx - s * 0.35, cy, cx + s * 0.35, cy, color, 0.6)
      addIcon(cx, cy - s * 0.35, cx, cy + s * 0.35, color, 0.6)
    }

    function iconMobile(cx: number, cy: number, s: number, color: string) {
      iconRect(cx - s * 0.25, cy - s * 0.4, s * 0.5, s * 0.8, color, 0.6)
      addIcon(cx - s * 0.02, cy - s * 0.37, cx + s * 0.02, cy - s * 0.37, color, 0.5)
      iconRect(cx - s * 0.18, cy - s * 0.3, s * 0.36, s * 0.5, color, 0.2)
      addIcon(cx - s * 0.04, cy + s * 0.34, cx + s * 0.04, cy + s * 0.34, color, 0.4)
      // Bell icon
      addIcon(cx - s * 0.06, cy - s * 0.22, cx + s * 0.06, cy - s * 0.22, color, 0.3)
      addIcon(cx - s * 0.06, cy - s * 0.22, cx - s * 0.06, cy - s * 0.15, color, 0.3)
      addIcon(cx + s * 0.06, cy - s * 0.22, cx + s * 0.06, cy - s * 0.15, color, 0.3)
    }

    function iconGear(cx: number, cy: number, s: number, color: string) {
      addIcon(cx - s * 0.3, cy - s * 0.3, cx + s * 0.3, cy - s * 0.3, color, 0.4)
      addIcon(cx + s * 0.3, cy - s * 0.3, cx + s * 0.3, cy + s * 0.3, color, 0.4)
      addIcon(cx + s * 0.3, cy + s * 0.3, cx - s * 0.3, cy + s * 0.3, color, 0.4)
      addIcon(cx - s * 0.3, cy + s * 0.3, cx - s * 0.3, cy - s * 0.3, color, 0.4)
      addIcon(cx - s * 0.15, cy - s * 0.15, cx + s * 0.15, cy - s * 0.15, color, 0.3)
      addIcon(cx + s * 0.15, cy - s * 0.15, cx + s * 0.15, cy + s * 0.15, color, 0.3)
      addIcon(cx + s * 0.15, cy + s * 0.15, cx - s * 0.15, cy + s * 0.15, color, 0.3)
      addIcon(cx - s * 0.15, cy + s * 0.15, cx - s * 0.15, cy - s * 0.15, color, 0.3)
    }

    function buildScene(w: number, h: number) {
      segments = []
      iconSegs = []
      const padX = w * 0.08
      const padY = h * 0.08
      const iw = w - padX * 2
      const ih = h - padY * 2

      rect(padX, padY, iw, ih, '#ffffff', 0.5)

      const titleBarY = padY + ih * 0.07
      addSeg(padX + 4, titleBarY, padX + iw - 4, titleBarY, 'rgba(255,255,255,0.15)', 0.3)
      const tlY = titleBarY - 3
      const tlColors = ['#ff5f56', '#ffbd2e', '#27c93f']
      for (let i = 0; i < 3; i++) {
        addSeg(padX + 16 + i * 14, tlY, padX + 16 + i * 14 + 1, tlY, tlColors[i], 0.9)
      }

      const colors = {
        phone: '#27c93f',
        store: '#5dade2',
        cross: '#a855f7',
        mobile: '#00e5ff',
        gear: '#f59e0b',
      }

      // Cards row
      const cardW = iw * 0.16
      const cardH = ih * 0.32
      const cardY = padY + ih * 0.12
      const cardGap = iw * 0.03
      const cardStartX = padX + (iw - (cardW * 5 + cardGap * 4)) / 2

      const cards = [
        { label: 'iOS App', draw: iconPhone, color: colors.phone },
        { label: 'App Store', draw: iconStore, color: colors.store },
        { label: 'Android', draw: iconCross, color: colors.cross },
        { label: 'Cross Plat', draw: iconMobile, color: colors.mobile },
        { label: 'Config', draw: iconGear, color: colors.gear },
      ]

      for (let i = 0; i < cards.length; i++) {
        const cx = cardStartX + i * (cardW + cardGap)
        rect(cx, cardY, cardW, cardH, cards[i].color, 0.4)
        cards[i].draw(cx + cardW / 2, cardY + cardH * 0.38, cardW * 0.8, cards[i].color)
      }

      for (let i = 0; i < cards.length - 1; i++) {
        const x1 = cardStartX + (i + 1) * cardW + i * cardGap + cardGap * 0.15
        const x2 = x1 + cardGap * 0.7
        const y = cardY + cardH / 2
        addSeg(x1, y, x2, y, 'rgba(255,255,255,0.2)', 0.3)
        addSeg(x2 - 5, y - 3, x2, y, 'rgba(255,255,255,0.2)', 0.3)
        addSeg(x2 - 5, y + 3, x2, y, 'rgba(255,255,255,0.2)', 0.3)
      }

      // Workflow pipeline
      const wfY = padY + ih * 0.56
      const wfH = ih * 0.36
      const steps = [
        { label: 'Design', color: colors.mobile },
        { label: 'Develop', color: colors.phone },
        { label: 'Test', color: colors.cross },
        { label: 'Deploy', color: colors.store },
        { label: 'Support', color: colors.gear },
      ]
      const stepGap = iw * 0.025
      const stepW = (iw * 0.9 - stepGap * (steps.length - 1)) / steps.length
      const stepBoxH = wfH * 0.45

      for (let i = 0; i < steps.length; i++) {
        const sx = padX + iw * 0.05 + i * (stepW + stepGap)
        const sy = wfY + wfH * 0.25
        rect(sx, sy, stepW, stepBoxH, steps[i].color, 0.45)
        if (i < steps.length - 1) {
          const ax = sx + stepW + 2
          const ay = sy + stepBoxH / 2
          addSeg(ax, ay, ax + stepGap - 4, ay, steps[i].color, 0.3)
          addSeg(ax + stepGap - 8, ay - 3, ax + stepGap - 4, ay, steps[i].color, 0.3)
          addSeg(ax + stepGap - 8, ay + 3, ax + stepGap - 4, ay, steps[i].color, 0.3)
        }
      }

      const flowX = cardStartX + cardW * 2.5 + cardGap * 2
      const flowToY = wfY + wfH * 0.25
      addSeg(flowX, cardY + cardH, flowX, flowToY - 6, 'rgba(255,255,255,0.08)', 0.2)
      addSeg(flowX - 4, flowToY - 10, flowX, flowToY - 6, 'rgba(255,255,255,0.08)', 0.2)
      addSeg(flowX + 4, flowToY - 10, flowX, flowToY - 6, 'rgba(255,255,255,0.08)', 0.2)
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
        if (len < 2) continue
        ctx!.beginPath()
        ctx!.moveTo(seg.x1, seg.y1)
        ctx!.lineTo(seg.x2, seg.y2)
        ctx!.strokeStyle = seg.color
        ctx!.globalAlpha = seg.alpha
        ctx!.lineWidth = 1.5
        ctx!.setLineDash([5, 8])
        ctx!.lineDashOffset = -offset
        ctx!.stroke()
      }

      ctx!.setLineDash([])
      for (const seg of iconSegs) {
        ctx!.beginPath()
        ctx!.moveTo(seg.x1, seg.y1)
        ctx!.lineTo(seg.x2, seg.y2)
        ctx!.strokeStyle = seg.color
        ctx!.globalAlpha = seg.alpha
        ctx!.lineWidth = 1.8
        ctx!.stroke()
      }

      const padX2 = w * 0.08
      const padY2 = h * 0.08
      const iw2 = w - padX2 * 2
      const ih2 = h - padY2 * 2
      const cardW2 = iw2 * 0.16
      const cardH2 = ih2 * 0.32
      const cardY2 = padY2 + ih2 * 0.12
      const cardGap2 = iw2 * 0.03
      const cardStartX2 = padX2 + (iw2 - (cardW2 * 5 + cardGap2 * 4)) / 2

      const cardLabels = ['iOS App', 'App Store', 'Android', 'Cross Plat', 'Config']
      const cardColors = ['#27c93f', '#5dade2', '#a855f7', '#00e5ff', '#f59e0b']
      const fontSize = Math.min(10, cardW2 * 0.11)
      ctx!.font = `600 ${fontSize}px sans-serif`
      ctx!.textAlign = 'center'
      for (let i = 0; i < cardLabels.length; i++) {
        const cx = cardStartX2 + i * (cardW2 + cardGap2) + cardW2 / 2
        ctx!.fillStyle = cardColors[i]
        ctx!.globalAlpha = 0.85
        ctx!.fillText(cardLabels[i], cx, cardY2 + cardH2 + fontSize + 4)
      }

      const wfY2 = padY2 + ih2 * 0.56
      const wfH2 = ih2 * 0.36
      const stepLabels = ['Design', 'Develop', 'Test', 'Deploy', 'Support']
      const stepColors = ['#00e5ff', '#27c93f', '#a855f7', '#5dade2', '#f59e0b']
      const stepGap2 = iw2 * 0.025
      const stepW2 = (iw2 * 0.9 - stepGap2 * (stepLabels.length - 1)) / stepLabels.length
      const stepBoxH2 = wfH2 * 0.45
      const wfFontSize = Math.min(9, stepW2 * 0.1)
      ctx!.font = `600 ${wfFontSize}px sans-serif`
      for (let i = 0; i < stepLabels.length; i++) {
        const sx = padX2 + iw2 * 0.05 + i * (stepW2 + stepGap2) + stepW2 / 2
        const sy = wfY2 + wfH2 * 0.25 + stepBoxH2 / 2 + 3
        ctx!.fillStyle = stepColors[i]
        ctx!.globalAlpha = 0.8
        ctx!.fillText(stepLabels[i], sx, sy)
      }

      ctx!.setLineDash([])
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
