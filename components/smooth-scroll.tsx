'use client'

import Lenis from 'lenis'
import { useEffect } from 'react'

let instance: Lenis | null = null

export function getLenis() {
  return instance
}

export function setScrollLocked(locked: boolean) {
  if (locked) instance?.stop()
  else instance?.start()
}

export function scrollToHash(hash: string) {
  const target = document.querySelector(hash)
  if (!target) return
  if (instance) instance.scrollTo(target as HTMLElement, { offset: -64, duration: 1.4 })
  else target.scrollIntoView({ behavior: 'smooth' })
}

export function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const lenis = new Lenis({
      lerp: 0.1,
      wheelMultiplier: 1,
      anchors: { offset: -64, duration: 1.4 },
    })
    instance = lenis

    let frame = 0
    const raf = (time: number) => {
      lenis.raf(time)
      frame = requestAnimationFrame(raf)
    }
    frame = requestAnimationFrame(raf)

    return () => {
      cancelAnimationFrame(frame)
      lenis.destroy()
      instance = null
    }
  }, [])

  return null
}
