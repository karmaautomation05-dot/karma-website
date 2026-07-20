'use client'

import { useEffect, useRef } from 'react'

type IconDraw = (cx: number, cy: number, s: number) => void

interface NodeDef {
  label: string
  icon: IconDraw
  color: string
}

interface NodePos {
  x: number; y: number; w: number; h: number
  def: NodeDef
}

interface ConnDef {
  x1: number; y1: number; cx1: number; cy1: number
  cx2: number; cy2: number; x2: number; y2: number
  color: string; alpha: number
}

export default function AiLayoutParticles() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let animId = 0
    let nodes: NodePos[] = []
    let conns: ConnDef[] = []

    // ─── Icon drawing helpers ────────────────────────────────────────
    const dot = (cx: number, cy: number, s: number, col: string, a: number) => {
      ctx!.fillStyle = col; ctx!.globalAlpha = a
      ctx!.beginPath(); ctx!.arc(cx, cy, s * 0.06, 0, Math.PI * 2); ctx!.fill()
    }

    // WhatsApp bubble
    function iconChat(cx: number, cy: number, s: number) {
      const w = s * 0.28, h = s * 0.22, col = '#25D366'
      ctx!.strokeStyle = col; ctx!.globalAlpha = 0.7; ctx!.lineWidth = 1.5
      ctx!.beginPath(); ctx!.roundRect(cx - w, cy - h, w * 2, h * 2, s * 0.06); ctx!.stroke()
      ctx!.beginPath()
      ctx!.moveTo(cx + w - s * 0.03, cy + h - s * 0.02)
      ctx!.lineTo(cx + w + s * 0.08, cy + h + s * 0.08)
      ctx!.stroke()
      dot(cx + w * 0.08, cy, s, col, 0.7)
    }

    // Email envelope
    function iconEmail(cx: number, cy: number, s: number) {
      const w = s * 0.3, h = s * 0.22, col = '#3b82f6'
      ctx!.strokeStyle = col; ctx!.globalAlpha = 0.7; ctx!.lineWidth = 1.5
      ctx!.beginPath(); ctx!.roundRect(cx - w, cy - h, w * 2, h * 2, s * 0.04); ctx!.stroke()
      ctx!.beginPath()
      ctx!.moveTo(cx - w, cy - h); ctx!.lineTo(cx, cy + s * 0.02); ctx!.lineTo(cx + w, cy - h)
      ctx!.stroke()
    }

    // Webhook / link
    function iconWebhook(cx: number, cy: number, s: number) {
      const col = '#a855f7'; ctx!.strokeStyle = col; ctx!.globalAlpha = 0.7; ctx!.lineWidth = 1.5
      // Link chain
      ctx!.beginPath()
      ctx!.arc(cx - s * 0.12, cy - s * 0.1, s * 0.14, 0, Math.PI * 2)
      ctx!.stroke()
      ctx!.beginPath()
      ctx!.arc(cx + s * 0.12, cy + s * 0.1, s * 0.14, 0, Math.PI * 2)
      ctx!.stroke()
      // Tangent lines
      ctx!.beginPath()
      ctx!.moveTo(cx - s * 0.08, cy - s * 0.2); ctx!.lineTo(cx - s * 0.18, cy + s * 0.04)
      ctx!.moveTo(cx + s * 0.08, cy + s * 0.2); ctx!.lineTo(cx + s * 0.18, cy - s * 0.04)
      ctx!.stroke()
    }

    // Reply arrow
    function iconBrain(cx: number, cy: number, s: number) {
      const col = '#00e5ff'; ctx!.strokeStyle = col; ctx!.globalAlpha = 0.6; ctx!.lineWidth = 1.5
      ctx!.beginPath()
      ctx!.arc(cx, cy, s * 0.25, 0, Math.PI * 2)
      ctx!.stroke()
      // Hemisphere divide
      ctx!.beginPath()
      ctx!.moveTo(cx, cy - s * 0.25); ctx!.lineTo(cx, cy + s * 0.25)
      ctx!.stroke()
      // Neural dots
      const dotCol = col
      ctx!.fillStyle = dotCol; ctx!.globalAlpha = 0.5
      const pts = [
        [cx - s * 0.1, cy - s * 0.12], [cx + s * 0.1, cy - s * 0.12],
        [cx - s * 0.05, cy + s * 0.05], [cx + s * 0.05, cy + s * 0.05],
        [cx - s * 0.12, cy + s * 0.12], [cx + s * 0.12, cy + s * 0.12],
      ]
      for (const [px, py] of pts) {
        ctx!.beginPath(); ctx!.arc(px, py, s * 0.03, 0, Math.PI * 2); ctx!.fill()
      }
    }

    // Transform / arrows swap
    function iconTransform(cx: number, cy: number, s: number) {
      const col = '#14b8a6'; ctx!.strokeStyle = col; ctx!.globalAlpha = 0.6; ctx!.lineWidth = 1.5
      ctx!.beginPath()
      ctx!.moveTo(cx + s * 0.25, cy - s * 0.18); ctx!.lineTo(cx + s * 0.05, cy - s * 0.18)
      ctx!.lineTo(cx + s * 0.05, cy - s * 0.08)
      ctx!.stroke()
      ctx!.beginPath()
      ctx!.moveTo(cx - s * 0.25, cy + s * 0.18); ctx!.lineTo(cx - s * 0.05, cy + s * 0.18)
      ctx!.lineTo(cx - s * 0.05, cy + s * 0.08)
      ctx!.stroke()
      // Transfer arrow head
      ctx!.beginPath()
      ctx!.moveTo(cx + s * 0.05, cy - s * 0.18); ctx!.lineTo(cx + s * 0.12, cy - s * 0.25)
      ctx!.moveTo(cx - s * 0.05, cy + s * 0.18); ctx!.lineTo(cx - s * 0.12, cy + s * 0.25)
      ctx!.stroke()
      // Dotted transfer line
      ctx!.setLineDash([2, 3])
      ctx!.beginPath()
      ctx!.moveTo(cx + s * 0.05, cy - s * 0.02); ctx!.lineTo(cx - s * 0.05, cy + s * 0.02)
      ctx!.stroke()
      ctx!.setLineDash([])
    }

    // Route / diamond
    function iconRoute(cx: number, cy: number, s: number) {
      const col = '#ec4899'; ctx!.strokeStyle = col; ctx!.globalAlpha = 0.6; ctx!.lineWidth = 1.5
      ctx!.beginPath()
      ctx!.moveTo(cx, cy - s * 0.25); ctx!.lineTo(cx + s * 0.2, cy)
      ctx!.lineTo(cx, cy + s * 0.25); ctx!.lineTo(cx - s * 0.2, cy)
      ctx!.closePath(); ctx!.stroke()
      // Dot in center
      dot(cx, cy, s, col, 0.6)
    }

    // Reply arrow
    function iconReply(cx: number, cy: number, s: number) {
      const col = '#22c55e'; ctx!.strokeStyle = col; ctx!.globalAlpha = 0.7; ctx!.lineWidth = 1.5
      ctx!.beginPath()
      ctx!.moveTo(cx - s * 0.25, cy); ctx!.lineTo(cx + s * 0.2, cy)
      ctx!.moveTo(cx + s * 0.2, cy); ctx!.lineTo(cx + s * 0.1, cy - s * 0.12)
      ctx!.moveTo(cx + s * 0.2, cy); ctx!.lineTo(cx + s * 0.1, cy + s * 0.12)
      ctx!.stroke()
      ctx!.beginPath()
      ctx!.arc(cx - s * 0.25, cy, s * 0.04, 0, Math.PI * 2)
      ctx!.fill()
    }

    // Bell / notify
    function iconBell(cx: number, cy: number, s: number) {
      const col = '#0ea5e9'; ctx!.strokeStyle = col; ctx!.globalAlpha = 0.6; ctx!.lineWidth = 1.5
      // Dome
      ctx!.beginPath()
      ctx!.moveTo(cx - s * 0.22, cy - s * 0.1)
      ctx!.quadraticCurveTo(cx - s * 0.22, cy - s * 0.25, cx, cy - s * 0.32)
      ctx!.quadraticCurveTo(cx + s * 0.22, cy - s * 0.25, cx + s * 0.22, cy - s * 0.1)
      ctx!.stroke()
      // Bottom
      ctx!.beginPath()
      ctx!.moveTo(cx - s * 0.26, cy - s * 0.1); ctx!.lineTo(cx + s * 0.26, cy - s * 0.1)
      ctx!.stroke()
      // Clapper
      ctx!.beginPath()
      ctx!.arc(cx, cy + s * 0.02, s * 0.04, 0, Math.PI * 2)
      ctx!.stroke()
      // Ring
      ctx!.beginPath()
      ctx!.arc(cx, cy - s * 0.1, s * 0.03, 0, Math.PI * 2)
      ctx!.fill()
    }

    // Database / store
    function iconDB(cx: number, cy: number, s: number) {
      const col = '#f97316'; ctx!.strokeStyle = col; ctx!.globalAlpha = 0.6; ctx!.lineWidth = 1.5
      const w = s * 0.25, h = s * 0.2
      // Cylinder body
      ctx!.beginPath()
      ctx!.moveTo(cx - w, cy - h); ctx!.lineTo(cx - w, cy + h)
      ctx!.quadraticCurveTo(cx - w, cy + h + s * 0.08, cx, cy + h + s * 0.08)
      ctx!.quadraticCurveTo(cx + w, cy + h + s * 0.08, cx + w, cy + h)
      ctx!.lineTo(cx + w, cy - h)
      ctx!.quadraticCurveTo(cx + w, cy - h - s * 0.08, cx, cy - h - s * 0.08)
      ctx!.quadraticCurveTo(cx - w, cy - h - s * 0.08, cx - w, cy - h)
      ctx!.stroke()
      // Mid line
      ctx!.beginPath()
      ctx!.moveTo(cx - w, cy); ctx!.lineTo(cx + w, cy)
      ctx!.stroke()
    }

    // ─── Scene layout ────────────────────────────────────────────────
    function buildScene(w: number, h: number) {
      nodes = []; conns = []
      const pad = w * 0.06
      const iw = w - pad * 2
      const ih = h - pad * 2
      const nodeW = iw * 0.24
      const rowGap = ih * 0.045
      const nodeH = (ih * 0.76 - rowGap * 2) / 3
      const areaTop = pad + ih * 0.17
      const colX = [pad + iw * 0.04, pad + iw * 0.40, pad + iw * 0.72]

      const COL = {
        wa: '#25D366', email: '#3b82f6', webhook: '#a855f7',
        brain: '#00e5ff', transform: '#14b8a6', route: '#ec4899',
        reply: '#22c55e', bell: '#0ea5e9', db: '#f97316',
      }

      const triggers: NodeDef[] = [
        { label: 'WhatsApp', icon: iconChat, color: COL.wa },
        { label: 'Email', icon: iconEmail, color: COL.email },
        { label: 'Webhook', icon: iconWebhook, color: COL.webhook },
      ]
      const processors: NodeDef[] = [
        { label: 'Classify', icon: iconBrain, color: COL.brain },
        { label: 'Transform', icon: iconTransform, color: COL.transform },
        { label: 'Route', icon: iconRoute, color: COL.route },
      ]
      const actions: NodeDef[] = [
        { label: 'Respond', icon: iconReply, color: COL.reply },
        { label: 'Notify', icon: iconBell, color: COL.bell },
        { label: 'Store', icon: iconDB, color: COL.db },
      ]

      function placeNodes(col: NodeDef[], colIdx: number): NodePos[] {
        const out: NodePos[] = []
        for (let r = 0; r < col.length; r++) {
          out.push({
            x: colX[colIdx], y: areaTop + r * (nodeH + rowGap),
            w: nodeW, h: nodeH, def: col[r],
          })
        }
        return out
      }

      const trigNodes = placeNodes(triggers, 0)
      const procNodes = placeNodes(processors, 1)
      const actNodes = placeNodes(actions, 2)
      nodes = [...trigNodes, ...procNodes, ...actNodes]

      // ─── Connection curves ────────────────────────────────────────
      function addConn(n1: NodePos, n2: NodePos, color: string, alpha: number) {
        const x1 = n1.x + n1.w, y1 = n1.y + n1.h / 2
        const x2 = n2.x, y2 = n2.y + n2.h / 2
        const dx = (x2 - x1) * 0.4
        const spread = Math.abs(y2 - y1) * 0.35 + 15
        conns.push({
          x1, y1,
          cx1: x1 + dx, cy1: y1 - spread,
          cx2: x2 - dx, cy2: y2 + spread,
          x2, y2,
          color, alpha,
        })
      }

      // Trigger → Processor
      addConn(trigNodes[0], procNodes[0], COL.wa, 0.30)
      addConn(trigNodes[1], procNodes[1], COL.email, 0.30)
      addConn(trigNodes[2], procNodes[2], COL.webhook, 0.30)

      // Processor → Action
      addConn(procNodes[0], actNodes[0], COL.brain, 0.30)
      addConn(procNodes[1], actNodes[1], COL.transform, 0.30)
      addConn(procNodes[2], actNodes[2], COL.route, 0.30)
    }

    // ─── Animation ───────────────────────────────────────────────────
    function drawNodeGlow(n: NodePos, color: string) {
      const grad = ctx!.createRadialGradient(n.x + n.w / 2, n.y + n.h / 2, 0, n.x + n.w / 2, n.y + n.h / 2, n.w * 0.6)
      grad.addColorStop(0, color.replace(')', ',0.12)').replace('rgb', 'rgba').replace('#', 'rgba(') || `${color}1a`)
      grad.addColorStop(1, 'transparent')
      ctx!.fillStyle = grad
      ctx!.globalAlpha = 0.4
      ctx!.fillRect(n.x - 4, n.y - 4, n.w + 8, n.h + 8)
    }

    function drawNodeFrame(n: NodePos, color: string) {
      ctx!.strokeStyle = color
      ctx!.globalAlpha = 0.55
      ctx!.lineWidth = 1.6
      ctx!.setLineDash([4, 6])
      ctx!.lineDashOffset = -(performance.now() * 0.025) % 10
      ctx!.beginPath()
      ctx!.roundRect(n.x, n.y, n.w, n.h, 4)
      ctx!.stroke()
      ctx!.setLineDash([])
    }

    function drawNodeFill(n: NodePos, color: string) {
      ctx!.fillStyle = color
      ctx!.globalAlpha = 0.12
      ctx!.beginPath()
      ctx!.roundRect(n.x, n.y, n.w, n.h, 4)
      ctx!.fill()
      // Highlight top edge
      ctx!.fillStyle = color
      ctx!.globalAlpha = 0.18
      ctx!.fillRect(n.x + 2, n.y, n.w - 4, 2)
    }

    function drawNodeLabel(n: NodePos, color: string) {
      const fs = Math.min(9, n.w * 0.12)
      ctx!.font = `700 ${fs}px sans-serif`
      ctx!.textAlign = 'center'
      ctx!.fillStyle = color
      ctx!.globalAlpha = 0.95
      ctx!.fillText(n.def.label, n.x + n.w / 2, n.y + n.h - 4)
    }

    function drawConnection(c: ConnDef) {
      const offset = -(performance.now() * 0.035) % 20
      ctx!.strokeStyle = c.color
      ctx!.globalAlpha = c.alpha
      ctx!.lineWidth = 1.8
      ctx!.setLineDash([5, 7])
      ctx!.lineDashOffset = offset
      ctx!.beginPath()
      ctx!.moveTo(c.x1, c.y1)
      ctx!.bezierCurveTo(c.cx1, c.cy1, c.cx2, c.cy2, c.x2, c.y2)
      ctx!.stroke()
      ctx!.setLineDash([])
      // Flow dot
      const t = ((performance.now() * 0.035) % 20) / 20
      const mt = 1 - t
      const px = mt * mt * c.x1 + 2 * mt * t * c.cx1 + t * t * c.x2
      const py = mt * mt * c.y1 + 2 * mt * t * c.cy1 + t * t * c.y2
      ctx!.fillStyle = c.color
      ctx!.globalAlpha = 0.7
      ctx!.beginPath()
      ctx!.arc(px, py, 3, 0, Math.PI * 2)
      ctx!.fill()
    }

    function animate() {
      if (!canvas) return
      const w = canvas.clientWidth
      const h = canvas.clientHeight
      if (w === 0 || h === 0) { animId = requestAnimationFrame(animate); return }
      ctx!.clearRect(0, 0, w, h)

      const pad = w * 0.06
      const iw = w - pad * 2
      const ih = h - pad * 2

      // ─── Outer dashed border ─────────────────────────────────────
      const borderOffset = -(performance.now() * 0.015) % 16
      ctx!.strokeStyle = '#ffffff'
      ctx!.globalAlpha = 0.6
      ctx!.lineWidth = 1.5
      ctx!.setLineDash([5, 8])
      ctx!.lineDashOffset = borderOffset
      ctx!.strokeRect(pad, pad, iw, ih)
      ctx!.setLineDash([])

      // ─── Title bar ─────────────────────────────────────────────
      const titleY = pad + ih * 0.07
      ctx!.strokeStyle = 'rgba(255,255,255,0.25)'
      ctx!.globalAlpha = 0.5
      ctx!.lineWidth = 1
      ctx!.setLineDash([5, 8])
      ctx!.lineDashOffset = borderOffset
      ctx!.beginPath()
      ctx!.moveTo(pad + 4, titleY); ctx!.lineTo(pad + iw - 4, titleY)
      ctx!.stroke()
      ctx!.setLineDash([])

      // Traffic dots
      const dotColors = ['#ff5f56', '#ffbd2e', '#27c93f']
      for (let i = 0; i < 3; i++) {
        const dx = pad + 12 + i * 12
        ctx!.fillStyle = dotColors[i]
        ctx!.globalAlpha = 0.95
        ctx!.beginPath()
        ctx!.arc(dx, titleY - 2, 4, 0, Math.PI * 2)
        ctx!.fill()
      }

      // Title label
      ctx!.font = `800 10px sans-serif`
      ctx!.textAlign = 'center'
      ctx!.fillStyle = '#bfff00'
      ctx!.globalAlpha = 0.7
      ctx!.fillText('AI AUTOMATION WORKFLOW', pad + iw / 2, titleY - 5)

      // ─── Column headers ─────────────────────────────────────────
      const colLabels = ['Triggers', 'AI Process', 'Actions']
      const colX = [pad + iw * 0.04, pad + iw * 0.40, pad + iw * 0.72]
      const nodeW = iw * 0.24
      ctx!.font = `700 8px sans-serif`
      ctx!.textAlign = 'center'
      const colHeaderColors = ['rgba(255,255,255,0.5)', 'rgba(0,229,255,0.6)', 'rgba(255,255,255,0.5)']
      for (let c = 0; c < 3; c++) {
        ctx!.fillStyle = colHeaderColors[c]
        ctx!.globalAlpha = 0.7
        ctx!.fillText(colLabels[c], colX[c] + nodeW / 2, pad + ih * 0.14)
      }

      // ─── Draw connections ───────────────────────────────────────
      for (const c of conns) drawConnection(c)

      // ─── Draw nodes ─────────────────────────────────────────────
      for (const n of nodes) {
        drawNodeFill(n, n.def.color)
        drawNodeFrame(n, n.def.color)
        n.def.icon(n.x + n.w / 2, n.y + n.h * 0.38, n.h * 0.5)
        drawNodeLabel(n, n.def.color)
      }

      ctx!.setLineDash([])
      ctx!.globalAlpha = 1
      animId = requestAnimationFrame(animate)
    }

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
