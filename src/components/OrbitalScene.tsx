'use client'

import { useEffect, useRef } from 'react'
import type * as THREE from 'three'

export default function OrbitalScene() {
  const mountRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    let scene: THREE.Scene
    let camera: THREE.PerspectiveCamera
    let renderer: THREE.WebGLRenderer
    const rings: { group: THREE.Mesh; electronGroup: THREE.Group; config: { radius: number; tiltX: number; tiltY: number; color: number; speed: number }; angle: number }[] = []
    let animationId: number
    let isVisible = true

    async function init() {
      const THREE = await import('three')

      scene = new THREE.Scene()
      const w = mountRef.current!.clientWidth
      const h = mountRef.current!.clientHeight
      camera = new THREE.PerspectiveCamera(50, w / h, 0.1, 1000)
      camera.position.set(0, 0.3, 1.4)
      camera.lookAt(0, 0, 0)

      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true })
      renderer.setSize(w, h)
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
      renderer.toneMapping = THREE.ACESFilmicToneMapping
      renderer.toneMappingExposure = 1
      mountRef.current!.appendChild(renderer.domElement)

      const canvas = document.createElement('canvas')
      canvas.width = 128
      canvas.height = 128
      const ctx = canvas.getContext('2d')!
      const gradient = ctx.createRadialGradient(64, 64, 0, 64, 64, 64)
      gradient.addColorStop(0, 'rgba(191,255,0,1)')
      gradient.addColorStop(0.3, 'rgba(191,255,0,0.6)')
      gradient.addColorStop(0.7, 'rgba(0,229,255,0.2)')
      gradient.addColorStop(1, 'rgba(0,0,0,0)')
      ctx.fillStyle = gradient
      ctx.fillRect(0, 0, 128, 128)
      const glowTexture = new THREE.CanvasTexture(canvas)

      const coreGeo = new THREE.SphereGeometry(0.12, 32, 32)
      const coreMat = new THREE.MeshBasicMaterial({ color: 0xbfff00 })
      const core = new THREE.Mesh(coreGeo, coreMat)
      scene.add(core)

      const glowSpriteMat = new THREE.SpriteMaterial({
        map: glowTexture,
        blending: THREE.AdditiveBlending,
        transparent: true,
        opacity: 0.6
      })
      const glowSprite = new THREE.Sprite(glowSpriteMat)
      glowSprite.scale.set(1.0, 1.0, 1)
      scene.add(glowSprite)

      const ringConfigs = [
        { radius: 0.25, tiltX: 0.2, tiltY: 0.5, color: 0xbfff00, speed: 0.4 },
        { radius: 0.38, tiltX: 0.7, tiltY: 0.3, color: 0x00e5ff, speed: 0.3 },
        { radius: 0.52, tiltX: 0.4, tiltY: 0.8, color: 0xbfff00, speed: 0.25 },
        { radius: 0.66, tiltX: 0.9, tiltY: 0.1, color: 0x00e5ff, speed: 0.2 },
        { radius: 0.80, tiltX: 0.3, tiltY: 0.6, color: 0xbfff00, speed: 0.15 },
      ]

      ringConfigs.forEach((cfg) => {
        const ringGeo = new THREE.TorusGeometry(cfg.radius, 0.008, 16, 80)
        const ringMat = new THREE.MeshBasicMaterial({ color: cfg.color, transparent: true, opacity: 0.3 })
        const ring = new THREE.Mesh(ringGeo, ringMat)
        ring.rotation.x = cfg.tiltX
        ring.rotation.y = cfg.tiltY
        scene.add(ring)

        const dotCount = 12
        for (let j = 0; j < dotCount; j++) {
          const dotGeo = new THREE.SphereGeometry(0.015, 6, 6)
          const dotMat = new THREE.MeshBasicMaterial({ color: cfg.color, transparent: true, opacity: 0.15 })
          const dot = new THREE.Mesh(dotGeo, dotMat)
          const angle = (j / dotCount) * Math.PI * 2
          dot.position.x = cfg.radius * Math.cos(angle)
          dot.position.z = cfg.radius * Math.sin(angle)
          const group = new THREE.Group()
          group.add(dot)
          group.rotation.x = cfg.tiltX
          group.rotation.y = cfg.tiltY
          scene.add(group)
        }

        const electronGeo = new THREE.SphereGeometry(0.05, 8, 8)
        const electronMat = new THREE.MeshBasicMaterial({ color: cfg.color })
        const electron = new THREE.Mesh(electronGeo, electronMat)
        const eGroup = new THREE.Group()
        eGroup.add(electron)
        eGroup.rotation.x = cfg.tiltX
        eGroup.rotation.y = cfg.tiltY
        scene.add(eGroup)

        const glowMat2 = new THREE.SpriteMaterial({
          map: glowTexture,
          blending: THREE.AdditiveBlending,
          transparent: true,
          opacity: 0.3
        })
        const eGlow = new THREE.Sprite(glowMat2)
        eGlow.scale.set(0.25, 0.25, 1)
        electron.add(eGlow)

        rings.push({ group: ring, electronGroup: eGroup, config: cfg, angle: Math.random() * Math.PI * 2 })
      })

      const gridHelper = new THREE.GridHelper(2, 10, 0xbfff00, 0x00e5ff)
      gridHelper.position.y = -0.6
      gridHelper.material.transparent = true
      gridHelper.material.opacity = 0.08
      scene.add(gridHelper)

      const obs = new IntersectionObserver((entries) => {
        isVisible = entries[0].isIntersecting
      })
      if (mountRef.current) obs.observe(mountRef.current)

      function animate() {
        animationId = requestAnimationFrame(animate)
        if (!isVisible) return

        rings.forEach((r) => {
          r.angle += 0.005 * r.config.speed
          const x = r.config.radius * Math.cos(r.angle)
          const z = r.config.radius * Math.sin(r.angle)
          r.electronGroup.position.set(x, 0, z)
        })

        renderer.render(scene, camera)
      }

      animate()

      const handleResize = () => {
        if (!mountRef.current) return
        const w = mountRef.current.clientWidth
        const h = mountRef.current.clientHeight
        camera.aspect = w / h
        camera.updateProjectionMatrix()
        renderer.setSize(w, h)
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
      className="wd-orbital-mount"
      style={{ width: '100%', height: '100%', pointerEvents: 'none' }}
    />
  )
}
