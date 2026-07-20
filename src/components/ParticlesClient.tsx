'use client'

import { ParticlesProvider } from '@tsparticles/react'
import { loadSlim } from '@tsparticles/slim'
import type { Engine } from '@tsparticles/engine'

export default function ParticlesClient({ children }: { children: React.ReactNode }) {
  async function init(engine: Engine) {
    await loadSlim(engine)
  }

  return <ParticlesProvider init={init}>{children}</ParticlesProvider>
}
