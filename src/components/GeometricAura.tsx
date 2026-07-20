'use client'

import { useEffect, useRef } from 'react'
import type * as THREE from 'three'

export default function GeometricAura() {
  const mountRef = useRef<HTMLDivElement>(null)
  const cleanupRef = useRef<(() => void) | null>(null)

  useEffect(() => {
    if (cleanupRef.current) return

    let cancelled = false
    let scene: THREE.Scene
    let camera: THREE.PerspectiveCamera
    let renderer: THREE.WebGLRenderer
    let effectComposer: any
    let controls: any
    let animationId: number
    let time = 0

    async function init() {
      if (cancelled) return
      const THREE = await import('three')
      const { OrbitControls } = await import('three/addons/controls/OrbitControls.js')
      const { EffectComposer } = await import('three/addons/postprocessing/EffectComposer.js')
      const { RenderPass } = await import('three/addons/postprocessing/RenderPass.js')
      const { UnrealBloomPass } = await import('three/addons/postprocessing/UnrealBloomPass.js')
      if (cancelled) return

      const w = mountRef.current!.clientWidth
      const h = mountRef.current!.clientHeight

      scene = new THREE.Scene()
      scene.background = null

      camera = new THREE.PerspectiveCamera(45, w / h, 0.1, 1000)
      camera.position.set(3, 2, 5)
      camera.lookAt(0, 0, 0)

      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
      renderer.setSize(w, h)
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
      renderer.toneMapping = THREE.ReinhardToneMapping
      renderer.toneMappingExposure = 1.2
      mountRef.current!.appendChild(renderer.domElement)

      const renderScene = new RenderPass(scene, camera)
      const bloomPass = new UnrealBloomPass(new THREE.Vector2(w, h), 1.2, 0.3, 0.85)
      bloomPass.threshold = 0.1
      bloomPass.strength = 0.8
      bloomPass.radius = 0.5

      effectComposer = new EffectComposer(renderer)
      effectComposer.addPass(renderScene)
      effectComposer.addPass(bloomPass)

      controls = new OrbitControls(camera, renderer.domElement)
      controls.enableDamping = true
      controls.dampingFactor = 0.05
      controls.autoRotate = true
      controls.autoRotateSpeed = 1.2
      controls.enableZoom = false
      controls.enablePan = false
      controls.rotateSpeed = 0.5
      controls.target.set(0, 0, 0)

      const ambientLight = new THREE.AmbientLight(0x222222)
      scene.add(ambientLight)

      const mainLight = new THREE.DirectionalLight(0xffffff, 1.2)
      mainLight.position.set(2, 3, 4)
      scene.add(mainLight)

      const backLight = new THREE.PointLight(0x4482764, 0.6)
      backLight.position.set(-2, 1, -3)
      scene.add(backLight)

      const fillLight = new THREE.PointLight(0xbfff00, 0.5)
      fillLight.position.set(1.5, 1, 2)
      scene.add(fillLight)

      const colorLight = new THREE.PointLight(0x00e5ff, 0.8)
      colorLight.position.set(1, 1, 2)
      scene.add(colorLight)

      const starGeometry = new THREE.BufferGeometry()
      const starCount = 800
      const starPositions = new Float32Array(starCount * 3)
      for (let i = 0; i < starCount; i++) {
        starPositions[i * 3] = 200 * (Math.random() - 0.5)
        starPositions[i * 3 + 1] = 100 * (Math.random() - 0.5)
        starPositions[i * 3 + 2] = 80 * (Math.random() - 0.5) - 40
      }
      starGeometry.setAttribute('position', new THREE.BufferAttribute(starPositions, 3))
      const starMaterial = new THREE.PointsMaterial({
        color: 0xaaddff,
        size: 0.08,
        transparent: true,
        opacity: 0.6,
      })
      const stars = new THREE.Points(starGeometry, starMaterial)
      scene.add(stars)

      const coreGeo = new THREE.IcosahedronGeometry(1.1, 0)
      const coreMat = new THREE.MeshStandardMaterial({
        color: 0xbfff00,
        emissive: 0x446600,
        roughness: 0.28,
        metalness: 0.75,
        flatShading: false,
        transparent: true,
        opacity: 0.92,
      })
      const coreMesh = new THREE.Mesh(coreGeo, coreMat)
      scene.add(coreMesh)

      const wireframeMat = new THREE.MeshBasicMaterial({
        color: 0x00e5ff,
        wireframe: true,
        transparent: true,
        opacity: 0.25,
      })
      const wireframeIco = new THREE.Mesh(coreGeo, wireframeMat)
      wireframeIco.scale.setScalar(1.08)
      scene.add(wireframeIco)

      const ringParticleCount = 1200
      const ringGeo = new THREE.BufferGeometry()
      const ringPositions = new Float32Array(ringParticleCount * 3)
      const ringColors = new Float32Array(ringParticleCount * 3)
      for (let i = 0; i < ringParticleCount; i++) {
        const a = (i / ringParticleCount) * Math.PI * 2
        const r = 1.55
        const x = Math.cos(a) * r
        const z = Math.sin(a) * r
        const y = 0.35 * Math.sin(3 * a)
        ringPositions[i * 3] = x
        ringPositions[i * 3 + 1] = y
        ringPositions[i * 3 + 2] = z
        ringColors[i * 3] = 0.4 + 0.6 * Math.sin(a)
        ringColors[i * 3 + 1] = 0.3 + 0.7 * Math.cos(1.7 * a)
        ringColors[i * 3 + 2] = 0.8 + 0.2 * Math.sin(2.3 * a)
      }
      ringGeo.setAttribute('position', new THREE.BufferAttribute(ringPositions, 3))
      ringGeo.setAttribute('color', new THREE.BufferAttribute(ringColors, 3))
      const ringMat = new THREE.PointsMaterial({
        size: 0.05,
        vertexColors: true,
        transparent: true,
        blending: THREE.AdditiveBlending,
      })
      const ringParticles = new THREE.Points(ringGeo, ringMat)
      scene.add(ringParticles)

      const torusMat = new THREE.MeshStandardMaterial({
        color: 0xbfff00,
        emissive: 0x446600,
        roughness: 0.3,
        metalness: 0.9,
      })
      const torusRing = new THREE.Mesh(new THREE.TorusGeometry(1.45, 0.045, 64, 500), torusMat)
      scene.add(torusRing)

      const torusRing2 = new THREE.Mesh(
        new THREE.TorusGeometry(1.68, 0.03, 64, 500),
        new THREE.MeshStandardMaterial({
          color: 0x00e5ff,
          emissive: 0x004466,
          roughness: 0.5,
          metalness: 0.7,
        })
      )
      scene.add(torusRing2)

      const cloudCount = 800
      const cloudGeo = new THREE.BufferGeometry()
      const cloudPositions = new Float32Array(cloudCount * 3)
      for (let i = 0; i < cloudCount; i++) {
        cloudPositions[i * 3] = 5 * (Math.random() - 0.5)
        cloudPositions[i * 3 + 1] = 3 * (Math.random() - 0.5)
        cloudPositions[i * 3 + 2] = 4 * (Math.random() - 0.5) - 1
      }
      cloudGeo.setAttribute('position', new THREE.BufferAttribute(cloudPositions, 3))
      const cloudMat = new THREE.PointsMaterial({
        color: 0x77ff99,
        size: 0.025,
        transparent: true,
        opacity: 0.4,
        blending: THREE.AdditiveBlending,
      })
      const cloudPoints = new THREE.Points(cloudGeo, cloudMat)
      scene.add(cloudPoints)

      const gridHelper = new THREE.GridHelper(12, 24, 0xbfff00, 0x00e5ff)
      gridHelper.position.y = -1.8
      gridHelper.material.transparent = true
      gridHelper.material.opacity = 0.2
      scene.add(gridHelper)

      function animate() {
        if (cancelled) return
        animationId = requestAnimationFrame(animate)
        time += 0.012

        coreMesh.rotation.y = 0.25 * time
        coreMesh.rotation.x = 0.2 * Math.sin(0.37 * time)
        coreMesh.rotation.z = 0.15 * Math.cos(0.23 * time)
        wireframeIco.rotation.copy(coreMesh.rotation)

        ringParticles.rotation.y = 0.35 * time
        ringParticles.rotation.x = 0.2 * Math.sin(0.28 * time)

        torusRing.rotation.x = Math.PI / 2
        torusRing.rotation.z = 0.5 * time
        torusRing2.rotation.x = Math.PI / 2 + 0.3
        torusRing2.rotation.z = 0.65 * time

        const hueShift = (0.2 * time) % (2 * Math.PI)
        colorLight.color.setHSL(0.55 + 0.1 * Math.sin(hueShift), 1, 0.6)

        stars.rotation.y += 0.0005
        stars.rotation.x += 0.0003

        cloudPoints.rotation.y = 0.05 * time
        cloudPoints.rotation.x = 0.1 * Math.sin(0.1 * time)

        controls.update()
        effectComposer.render()
      }

      animate()

      const handleResize = () => {
        if (cancelled || !mountRef.current) return
        const cw = mountRef.current.clientWidth
        const ch = mountRef.current.clientHeight
        camera.aspect = cw / ch
        camera.updateProjectionMatrix()
        renderer.setSize(cw, ch)
        effectComposer.setSize(cw, ch)
      }
      window.addEventListener('resize', handleResize)
    }

    init()

    const currentRef = mountRef.current
    cleanupRef.current = () => {
      cancelled = true
      if (animationId) cancelAnimationFrame(animationId)
      if (renderer) {
        renderer.dispose()
        if (currentRef?.contains(renderer.domElement)) {
          currentRef.removeChild(renderer.domElement)
        }
      }
    }

    return () => {
      cleanupRef.current?.()
      cleanupRef.current = null
    }
  }, [])

  return (
    <div
      ref={mountRef}
      style={{ width: '100%', height: '100%', pointerEvents: 'none' }}
    />
  )
}
