'use client'

import { useEffect, useRef } from 'react'
import type * as THREE from 'three'

export default function GlobeScene() {
  const mountRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    let scene: THREE.Scene
    let camera: THREE.PerspectiveCamera
    let renderer: THREE.WebGLRenderer
    let animationId: number
    let markerPulse = 0

    async function init() {
      const THREE = await import('three')

      const w = mountRef.current!.clientWidth
      const h = mountRef.current!.clientHeight

      scene = new THREE.Scene()
      camera = new THREE.PerspectiveCamera(40, w / h, 0.1, 1000)
      camera.position.set(0, 0.3, 3.2)
      camera.lookAt(0, 0, 0)

      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true })
      renderer.setSize(w, h)
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
      mountRef.current!.appendChild(renderer.domElement)

      const globeRadius = 1

      const canvas = document.createElement('canvas')
      canvas.width = 1024
      canvas.height = 512
      const ctx = canvas.getContext('2d')!

      ctx.fillStyle = 'rgba(0,0,0,0)'
      ctx.fillRect(0, 0, 1024, 512)

      ctx.strokeStyle = 'rgba(191,255,0,0.08)'
      ctx.lineWidth = 1
      for (let i = 0; i < 18; i++) {
        const lat = (i / 18) * Math.PI
        const y = (lat / Math.PI) * 512
        ctx.beginPath()
        ctx.moveTo(0, y)
        ctx.lineTo(1024, y)
        ctx.stroke()
      }
      for (let i = 0; i < 36; i++) {
        const x = (i / 36) * 1024
        ctx.beginPath()
        ctx.moveTo(x, 0)
        ctx.lineTo(x, 512)
        ctx.stroke()
      }

      ctx.strokeStyle = 'rgba(0,229,255,0.15)'
      ctx.lineWidth = 1.5
      for (let i = 0; i < 12; i++) {
        const lat = (i / 12) * Math.PI
        const y = (lat / Math.PI) * 512
        ctx.beginPath()
        ctx.moveTo(0, y)
        ctx.lineTo(1024, y)
        ctx.stroke()
      }
      for (let i = 0; i < 24; i++) {
        const x = (i / 24) * 1024
        ctx.beginPath()
        ctx.moveTo(x, 0)
        ctx.lineTo(x, 512)
        ctx.stroke()
      }

      const texture = new THREE.CanvasTexture(canvas)

      const globeGeo = new THREE.SphereGeometry(globeRadius, 48, 48)
      const globeMat = new THREE.MeshBasicMaterial({
        map: texture,
        transparent: true,
        opacity: 0.7,
        wireframe: false,
        color: 0xffffff,
      })
      const globe = new THREE.Mesh(globeGeo, globeMat)
      scene.add(globe)

      const wireframeMat = new THREE.MeshBasicMaterial({
        color: 0x00e5ff,
        wireframe: true,
        transparent: true,
        opacity: 0.08,
      })
      const wireframe = new THREE.Mesh(globeGeo.clone(), wireframeMat)
      wireframe.scale.set(1.005, 1.005, 1.005)
      scene.add(wireframe)

      const glowCanvas = document.createElement('canvas')
      glowCanvas.width = 128
      glowCanvas.height = 128
      const gCtx = glowCanvas.getContext('2d')!
      const gradient = gCtx.createRadialGradient(64, 64, 0, 64, 64, 64)
      gradient.addColorStop(0, 'rgba(191,255,0,1)')
      gradient.addColorStop(0.3, 'rgba(191,255,0,0.6)')
      gradient.addColorStop(0.7, 'rgba(0,229,255,0.2)')
      gradient.addColorStop(1, 'rgba(0,0,0,0)')
      gCtx.fillStyle = gradient
      gCtx.fillRect(0, 0, 128, 128)
      const glowTex = new THREE.CanvasTexture(glowCanvas)

      const glowMat = new THREE.SpriteMaterial({
        map: glowTex,
        blending: THREE.AdditiveBlending,
        transparent: true,
        opacity: 0.3,
      })
      const glowSprite = new THREE.Sprite(glowMat)
      glowSprite.scale.set(4, 4, 1)
      scene.add(glowSprite)

      const lat = 20.5937 * Math.PI / 180
      const lon = 78.9629 * Math.PI / 180
      const phi = Math.PI / 2 - lat
      const theta = lon
      const markerR = globeRadius * 1.01
      const mx = markerR * Math.sin(phi) * Math.cos(theta)
      const my = markerR * Math.cos(phi)
      const mz = markerR * Math.sin(phi) * Math.sin(theta)

      const markerGeo = new THREE.SphereGeometry(0.04, 12, 12)
      const markerMat = new THREE.MeshBasicMaterial({ color: 0xbfff00 })
      const marker = new THREE.Mesh(markerGeo, markerMat)
      marker.position.set(mx, my, mz)
      scene.add(marker)

      const markerGlowMat = new THREE.SpriteMaterial({
        map: glowTex,
        blending: THREE.AdditiveBlending,
        transparent: true,
        opacity: 0.8,
      })
      const markerGlow = new THREE.Sprite(markerGlowMat)
      markerGlow.position.set(mx, my, mz)
      markerGlow.scale.set(0.3, 0.3, 1)
      scene.add(markerGlow)

      function animate() {
        animationId = requestAnimationFrame(animate)

        globe.rotation.y += 0.003
        wireframe.rotation.y += 0.003
        glowSprite.rotation.y = globe.rotation.y

        markerPulse += 0.04
        const pulse = 0.5 + 0.5 * Math.sin(markerPulse)
        markerGlow.scale.set(0.2 + pulse * 0.25, 0.2 + pulse * 0.25, 1)
        markerGlow.material.opacity = 0.4 + pulse * 0.4

        marker.scale.set(1 + 0.3 * pulse, 1 + 0.3 * pulse, 1 + 0.3 * pulse)

        renderer.render(scene, camera)
      }

      animate()

      const handleResize = () => {
        if (!mountRef.current) return
        const cw = mountRef.current.clientWidth
        const ch = mountRef.current.clientHeight
        camera.aspect = cw / ch
        camera.updateProjectionMatrix()
        renderer.setSize(cw, ch)
      }
      window.addEventListener('resize', handleResize)
    }

    init()

    const currentRef = mountRef.current
    return () => {
      if (animationId) cancelAnimationFrame(animationId)
      if (renderer) {
        renderer.dispose()
        if (currentRef?.contains(renderer.domElement)) {
          currentRef.removeChild(renderer.domElement)
        }
      }
    }
  }, [])

  return (
    <div
      ref={mountRef}
      style={{ width: '100%', height: '100%', pointerEvents: 'none' }}
    />
  )
}
