'use client'

import { useEffect, useRef } from 'react'

type IconDraw = (cx: number, cy: number, s: number) => void

interface NodeDef {
  x: number; y: number; w: number; h: number
  label: string; icon: IconDraw; color: string
}

interface ConnDef {
  x1: number; y1: number; cx1: number; cy1: number
  cx2: number; cy2: number; x2: number; y2: number
  color: string; alpha: number
}

export default function SystemLayoutParticles() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let animId = 0
    let srcNodes: NodeDef[] = []
    let intNodes: NodeDef[] = []
    let dstNodes: NodeDef[] = []
    let conns: ConnDef[] = []

    // ─── Icons ───────────────────────────────────────────────────────
    function iconBrackets(cx: number, cy: number, s: number) {
      const col = '#5dade2'
      ctx!.strokeStyle = col; ctx!.globalAlpha = 0.85; ctx!.lineWidth = 1.8
      ctx!.beginPath()
      ctx!.moveTo(cx - s * 0.16, cy - s * 0.22); ctx!.lineTo(cx - s * 0.28, cy)
      ctx!.lineTo(cx - s * 0.16, cy + s * 0.22)
      ctx!.moveTo(cx + s * 0.16, cy - s * 0.22); ctx!.lineTo(cx + s * 0.28, cy)
      ctx!.lineTo(cx + s * 0.16, cy + s * 0.22)
      ctx!.stroke()
      ctx!.beginPath()
      ctx!.moveTo(cx - s * 0.03, cy - s * 0.26); ctx!.lineTo(cx + s * 0.03, cy + s * 0.26)
      ctx!.stroke()
    }

    function iconCloud(cx: number, cy: number, s: number) {
      const col = '#00e5ff'
      ctx!.strokeStyle = col; ctx!.globalAlpha = 0.85; ctx!.lineWidth = 1.8
      ctx!.beginPath()
      ctx!.arc(cx - s * 0.1, cy + s * 0.05, s * 0.18, Math.PI * 0.3, Math.PI * 1.7)
      ctx!.arc(cx + s * 0.12, cy + s * 0.05, s * 0.22, Math.PI * 0.3, Math.PI * 1.7)
      ctx!.moveTo(cx - s * 0.28, cy + s * 0.05)
      ctx!.quadraticCurveTo(cx - s * 0.35, cy - s * 0.1, cx - s * 0.15, cy - s * 0.15)
      ctx!.quadraticCurveTo(cx - s * 0.12, cy - s * 0.28, cx + s * 0.02, cy - s * 0.22)
      ctx!.quadraticCurveTo(cx + s * 0.08, cy - s * 0.3, cx + s * 0.2, cy - s * 0.22)
      ctx!.quadraticCurveTo(cx + s * 0.38, cy - s * 0.2, cx + s * 0.3, cy - s * 0.02)
      ctx!.quadraticCurveTo(cx + s * 0.35, cy + s * 0.08, cx + s * 0.22, cy + s * 0.05)
      ctx!.stroke()
    }

    function iconDB(cx: number, cy: number, s: number) {
      const col = '#a855f7'
      ctx!.strokeStyle = col; ctx!.globalAlpha = 0.85; ctx!.lineWidth = 1.8
      const w = s * 0.26, h = s * 0.22
      ctx!.beginPath()
      ctx!.moveTo(cx - w, cy - h)
      ctx!.quadraticCurveTo(cx - w, cy - h - s * 0.08, cx, cy - h - s * 0.08)
      ctx!.quadraticCurveTo(cx + w, cy - h - s * 0.08, cx + w, cy - h)
      ctx!.lineTo(cx + w, cy + h)
      ctx!.quadraticCurveTo(cx + w, cy + h + s * 0.08, cx, cy + h + s * 0.08)
      ctx!.quadraticCurveTo(cx - w, cy + h + s * 0.08, cx - w, cy + h)
      ctx!.closePath(); ctx!.stroke()
      ctx!.beginPath()
      ctx!.moveTo(cx - w, cy - h * 0.15); ctx!.lineTo(cx + w, cy - h * 0.15)
      ctx!.moveTo(cx - w, cy + h * 0.15); ctx!.lineTo(cx + w, cy + h * 0.15)
      ctx!.stroke()
    }

    function iconArchive(cx: number, cy: number, s: number) {
      const col = '#f59e0b'
      ctx!.strokeStyle = col; ctx!.globalAlpha = 0.85; ctx!.lineWidth = 1.8
      const w = s * 0.26, h = s * 0.22
      ctx!.beginPath(); ctx!.roundRect(cx - w, cy - h, w * 2, h * 2, 3); ctx!.stroke()
      ctx!.beginPath()
      ctx!.moveTo(cx - w, cy - h); ctx!.lineTo(cx + w, cy - h)
      ctx!.stroke()
      ctx!.beginPath()
      ctx!.moveTo(cx, cy - h + 4); ctx!.lineTo(cx, cy + h * 0.3)
      ctx!.moveTo(cx - s * 0.08, cy + h * 0.15); ctx!.lineTo(cx, cy + h * 0.3)
      ctx!.lineTo(cx + s * 0.08, cy + h * 0.15)
      ctx!.stroke()
    }

    function iconTransform(cx: number, cy: number, s: number) {
      const col = '#14b8a6'
      ctx!.strokeStyle = col; ctx!.globalAlpha = 0.85; ctx!.lineWidth = 1.8
      ctx!.beginPath()
      ctx!.moveTo(cx + s * 0.2, cy - s * 0.15); ctx!.lineTo(cx + s * 0.05, cy - s * 0.15)
      ctx!.lineTo(cx + s * 0.05, cy - s * 0.05)
      ctx!.moveTo(cx - s * 0.2, cy + s * 0.15); ctx!.lineTo(cx - s * 0.05, cy + s * 0.15)
      ctx!.lineTo(cx - s * 0.05, cy + s * 0.05)
      ctx!.stroke()
      ctx!.beginPath()
      ctx!.moveTo(cx + s * 0.05, cy - s * 0.15); ctx!.lineTo(cx + s * 0.12, cy - s * 0.22)
      ctx!.moveTo(cx - s * 0.05, cy + s * 0.15); ctx!.lineTo(cx - s * 0.12, cy + s * 0.22)
      ctx!.stroke()
      ctx!.setLineDash([2, 3])
      ctx!.beginPath(); ctx!.moveTo(cx + s * 0.05, cy - s * 0.02); ctx!.lineTo(cx - s * 0.05, cy + s * 0.02); ctx!.stroke()
      ctx!.setLineDash([])
    }

    function iconRoute(cx: number, cy: number, s: number) {
      const col = '#ec4899'
      ctx!.strokeStyle = col; ctx!.globalAlpha = 0.85; ctx!.lineWidth = 1.8
      ctx!.beginPath()
      ctx!.moveTo(cx, cy - s * 0.25); ctx!.lineTo(cx + s * 0.2, cy)
      ctx!.lineTo(cx, cy + s * 0.25); ctx!.lineTo(cx - s * 0.2, cy)
      ctx!.closePath(); ctx!.stroke()
      ctx!.fillStyle = col; ctx!.globalAlpha = 0.7
      ctx!.beginPath(); ctx!.arc(cx, cy, s * 0.04, 0, Math.PI * 2); ctx!.fill()
      ctx!.globalAlpha = 0.85; ctx!.lineWidth = 1.2
      ctx!.beginPath()
      ctx!.moveTo(cx + s * 0.2, cy); ctx!.lineTo(cx + s * 0.3, cy - s * 0.07)
      ctx!.moveTo(cx + s * 0.2, cy); ctx!.lineTo(cx + s * 0.3, cy + s * 0.07)
      ctx!.stroke()
    }

    function iconShield(cx: number, cy: number, s: number) {
      const col = '#6366f1'
      ctx!.strokeStyle = col; ctx!.globalAlpha = 0.85; ctx!.lineWidth = 1.8
      ctx!.beginPath()
      ctx!.moveTo(cx, cy - s * 0.28); ctx!.lineTo(cx + s * 0.25, cy - s * 0.22)
      ctx!.lineTo(cx + s * 0.25, cy + s * 0.08)
      ctx!.quadraticCurveTo(cx + s * 0.25, cy + s * 0.22, cx, cy + s * 0.28)
      ctx!.quadraticCurveTo(cx - s * 0.25, cy + s * 0.22, cx - s * 0.25, cy + s * 0.08)
      ctx!.lineTo(cx - s * 0.25, cy - s * 0.22)
      ctx!.closePath(); ctx!.stroke()
      // Checkmark
      ctx!.beginPath()
      ctx!.moveTo(cx - s * 0.08, cy + s * 0.02); ctx!.lineTo(cx, cy + s * 0.1); ctx!.lineTo(cx + s * 0.12, cy - s * 0.06)
      ctx!.stroke()
    }

    function iconMonitor(cx: number, cy: number, s: number) {
      const col = '#06b6d4'
      ctx!.strokeStyle = col; ctx!.globalAlpha = 0.85; ctx!.lineWidth = 1.8
      ctx!.beginPath()
      ctx!.ellipse(cx, cy, s * 0.32, s * 0.18, 0, 0, Math.PI * 2)
      ctx!.stroke()
      ctx!.fillStyle = col; ctx!.globalAlpha = 0.6
      ctx!.beginPath(); ctx!.arc(cx, cy, s * 0.08, 0, Math.PI * 2); ctx!.fill()
    }

    function iconChart(cx: number, cy: number, s: number) {
      const col = '#22c55e'
      ctx!.strokeStyle = col; ctx!.globalAlpha = 0.85; ctx!.lineWidth = 1.8
      // Bar chart
      const bw = s * 0.08
      ctx!.beginPath()
      ctx!.moveTo(cx - s * 0.3, cy + s * 0.28); ctx!.lineTo(cx + s * 0.3, cy + s * 0.28)
      ctx!.stroke()
      const bars = [
        [cx - s * 0.2, cy + s * 0.05],
        [cx - s * 0.05, cy - s * 0.12],
        [cx + s * 0.1, cy + s * 0.1],
        [cx + s * 0.22, cy - s * 0.2],
      ]
      for (const [bx, by] of bars) {
        ctx!.beginPath()
        ctx!.moveTo(bx, cy + s * 0.28); ctx!.lineTo(bx, by)
        ctx!.lineTo(bx + bw, by); ctx!.lineTo(bx + bw, cy + s * 0.28)
        ctx!.stroke()
      }
    }

    function iconScreen(cx: number, cy: number, s: number) {
      const col = '#0ea5e9'
      ctx!.strokeStyle = col; ctx!.globalAlpha = 0.85; ctx!.lineWidth = 1.8
      const w = s * 0.3, h = s * 0.22
      ctx!.beginPath(); ctx!.roundRect(cx - w, cy - h, w * 2, h * 2, 3); ctx!.stroke()
      ctx!.beginPath()
      ctx!.moveTo(cx - w * 0.5, cy + h); ctx!.lineTo(cx + w * 0.5, cy + h)
      ctx!.moveTo(cx, cy + h); ctx!.lineTo(cx, cy + h + s * 0.08)
      ctx!.moveTo(cx - s * 0.08, cy + h + s * 0.08); ctx!.lineTo(cx + s * 0.08, cy + h + s * 0.08)
      ctx!.stroke()
    }

    function iconBoxes(cx: number, cy: number, s: number) {
      const col = '#f97316'
      ctx!.strokeStyle = col; ctx!.globalAlpha = 0.85; ctx!.lineWidth = 1.8
      const w = s * 0.14, h = s * 0.09
      for (let i = 0; i < 3; i++) {
        const ox = (i - 1) * w * 0.7
        const oy = i * h * 0.35
        ctx!.beginPath(); ctx!.roundRect(cx + ox - w, cy + oy - h, w * 2, h * 2, 2); ctx!.stroke()
      }
    }

    // ─── Scene ───────────────────────────────────────────────────────
    function buildScene(w: number, h: number) {
      srcNodes = []; intNodes = []; dstNodes = []; conns = []
      const pad = w * 0.06
      const iw = w - pad * 2
      const ih = h - pad * 2
      const nodeW = iw * 0.17
      const nodeH = ih * 0.15
      const gapX = (iw - nodeW * 4) / 5
      const rows = [
        pad + ih * 0.20,
        pad + ih * 0.46,
        pad + ih * 0.72,
      ]
      const nodeXs = [0, 1, 2, 3].map(i => pad + gapX + i * (nodeW + gapX))

      const sources = [
        { label: 'API', icon: iconBrackets, color: '#5dade2' },
        { label: 'Cloud', icon: iconCloud, color: '#00e5ff' },
        { label: 'Database', icon: iconDB, color: '#a855f7' },
        { label: 'Legacy', icon: iconArchive, color: '#f59e0b' },
      ]
      const integrations = [
        { label: 'Transform', icon: iconTransform, color: '#14b8a6' },
        { label: 'Route', icon: iconRoute, color: '#ec4899' },
        { label: 'Validate', icon: iconShield, color: '#6366f1' },
        { label: 'Monitor', icon: iconMonitor, color: '#06b6d4' },
      ]
      const destinations = [
        { label: 'Storage', icon: iconDB, color: '#a855f7' },
        { label: 'Analytics', icon: iconChart, color: '#22c55e' },
        { label: 'Dashboards', icon: iconScreen, color: '#0ea5e9' },
        { label: 'Services', icon: iconBoxes, color: '#f97316' },
      ]

      function place(nodes: typeof sources, rowY: number): NodeDef[] {
        return nodes.map((n, i) => ({ x: nodeXs[i], y: rowY, w: nodeW, h: nodeH, ...n }))
      }

      srcNodes = place(sources, rows[0])
      intNodes = place(integrations, rows[1])
      dstNodes = place(destinations, rows[2])

      // Connections: each source → each integration, each integration → each destination
      function addConn(n1: NodeDef, n2: NodeDef, color: string, alpha: number) {
        const x1 = n1.x + n1.w / 2, y1 = n1.y + n1.h
        const x2 = n2.x + n2.w / 2, y2 = n2.y
        const dy = (y2 - y1) * 0.4
        const spread = Math.abs(x2 - x1) * 0.25 + 8
        conns.push({
          x1, y1, cx1: x1 + spread, cy1: y1 + dy,
          cx2: x2 + spread, cy2: y2 - dy, x2, y2,
          color, alpha,
        })
      }

      for (let s = 0; s < srcNodes.length; s++) {
        for (let i = 0; i < intNodes.length; i++) {
          addConn(srcNodes[s], intNodes[i], srcNodes[s].color, 0.18)
        }
      }
      for (let i = 0; i < intNodes.length; i++) {
        for (let d = 0; d < dstNodes.length; d++) {
          addConn(intNodes[i], dstNodes[d], intNodes[i].color, 0.18)
        }
      }
    }

    // ─── Drawing ─────────────────────────────────────────────────────
    function drawNodeFill(n: NodeDef) {
      ctx!.fillStyle = n.color; ctx!.globalAlpha = 0.1
      ctx!.beginPath(); ctx!.roundRect(n.x, n.y, n.w, n.h, 4); ctx!.fill()
      ctx!.globalAlpha = 0.16
      ctx!.fillRect(n.x + 2, n.y, n.w - 4, 2)
    }

    function drawNodeFrame(n: NodeDef) {
      ctx!.strokeStyle = n.color; ctx!.globalAlpha = 0.5
      ctx!.lineWidth = 1.5
      ctx!.setLineDash([3, 5])
      ctx!.lineDashOffset = -(performance.now() * 0.02) % 8
      ctx!.beginPath(); ctx!.roundRect(n.x, n.y, n.w, n.h, 4); ctx!.stroke()
      ctx!.setLineDash([])
    }

    function drawNodeIcon(n: NodeDef) {
      n.icon(n.x + n.w / 2, n.y + n.h * 0.4, n.h * 0.55)
    }

    function drawNodeLabel(n: NodeDef) {
      const fs = Math.min(8, n.w * 0.11)
      ctx!.font = `700 ${fs}px sans-serif`
      ctx!.textAlign = 'center'
      ctx!.fillStyle = n.color; ctx!.globalAlpha = 0.9
      ctx!.fillText(n.label, n.x + n.w / 2, n.y + n.h - 4)
    }

    function drawConnection(c: ConnDef) {
      const offset = -(performance.now() * 0.025) % 20
      ctx!.strokeStyle = c.color; ctx!.globalAlpha = c.alpha
      ctx!.lineWidth = 1.2
      ctx!.setLineDash([3, 5])
      ctx!.lineDashOffset = offset
      ctx!.beginPath()
      ctx!.moveTo(c.x1, c.y1)
      ctx!.bezierCurveTo(c.cx1, c.cy1, c.cx2, c.cy2, c.x2, c.y2)
      ctx!.stroke()
      ctx!.setLineDash([])
      // Flow dot
      const t = ((performance.now() * 0.025) % 20) / 20
      const mt = 1 - t
      const px = mt * mt * c.x1 + 2 * mt * t * c.cx1 + t * t * c.x2
      const py = mt * mt * c.y1 + 2 * mt * t * c.cy1 + t * t * c.y2
      ctx!.fillStyle = c.color; ctx!.globalAlpha = 0.6
      ctx!.beginPath(); ctx!.arc(px, py, 2.5, 0, Math.PI * 2); ctx!.fill()
    }

    function drawSectionLabel(name: string, y: number, w: number) {
      ctx!.font = `700 7px sans-serif`
      ctx!.textAlign = 'left'
      ctx!.fillStyle = 'rgba(255,255,255,0.3)'
      ctx!.globalAlpha = 0.6
      // Vertical label on left edge
      ctx!.save()
      ctx!.translate(w * 0.01, y + 6)
      ctx!.fillText(name, 0, 0)
      ctx!.restore()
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

      // Outer border
      const borderOffset = -(performance.now() * 0.012) % 16
      ctx!.strokeStyle = '#ffffff'; ctx!.globalAlpha = 0.6
      ctx!.lineWidth = 1.5
      ctx!.setLineDash([5, 8])
      ctx!.lineDashOffset = borderOffset
      ctx!.strokeRect(pad, pad, iw, ih)
      ctx!.setLineDash([])

      // Title bar
      const titleY = pad + ih * 0.07
      ctx!.strokeStyle = 'rgba(255,255,255,0.25)'; ctx!.globalAlpha = 0.5
      ctx!.lineWidth = 1
      ctx!.setLineDash([5, 8])
      ctx!.lineDashOffset = borderOffset
      ctx!.beginPath(); ctx!.moveTo(pad + 4, titleY); ctx!.lineTo(pad + iw - 4, titleY); ctx!.stroke()
      ctx!.setLineDash([])

      const dotClr = ['#ff5f56', '#ffbd2e', '#27c93f']
      for (let i = 0; i < 3; i++) {
        ctx!.fillStyle = dotClr[i]; ctx!.globalAlpha = 0.95
        ctx!.beginPath(); ctx!.arc(pad + 12 + i * 12, titleY - 2, 4, 0, Math.PI * 2); ctx!.fill()
      }

      ctx!.font = `800 10px sans-serif`; ctx!.textAlign = 'center'
      ctx!.fillStyle = '#bfff00'; ctx!.globalAlpha = 0.7
      ctx!.fillText('SYSTEM INTEGRATION PIPELINE', pad + iw / 2, titleY - 5)

      // Row divider lines + section labels
      const rows = [
        pad + ih * 0.20,
        pad + ih * 0.46,
        pad + ih * 0.72,
      ]
      const rowLabels = ['DATA SOURCES', 'INTEGRATION LAYER', 'DESTINATIONS']
      for (let r = 0; r < 3; r++) {
        const ly = rows[r] - 8
        // Subtle horizontal divider
        ctx!.strokeStyle = 'rgba(255,255,255,0.06)'
        ctx!.globalAlpha = 0.3
        ctx!.lineWidth = 1
        ctx!.beginPath(); ctx!.moveTo(pad + 8, ly); ctx!.lineTo(pad + iw - 8, ly); ctx!.stroke()
        // Label
        ctx!.font = `700 8px sans-serif`
        ctx!.textAlign = 'left'
        ctx!.fillStyle = rowLabels[r] === 'INTEGRATION LAYER' ? '#00e5ff' : 'rgba(255,255,255,0.4)'
        ctx!.globalAlpha = 0.5
        ctx!.fillText(rowLabels[r], pad + 10, ly - 2)
      }

      // Draw connections
      for (const c of conns) drawConnection(c)

      // Draw nodes
      function drawAll(nl: NodeDef[]) {
        for (const n of nl) { drawNodeFill(n); drawNodeFrame(n); drawNodeIcon(n); drawNodeLabel(n) }
      }
      drawAll(srcNodes)
      drawAll(intNodes)
      drawAll(dstNodes)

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
    return () => { cancelAnimationFrame(animId); window.removeEventListener('resize', resize) }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      style={{ width: '100%', height: '100%', display: 'block', background: 'transparent' }}
    />
  )
}
