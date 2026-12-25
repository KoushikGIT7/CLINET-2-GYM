'use client'

import { Volume2, VolumeX } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { INTRO_DONE_EVENT, INTRO_STORAGE_KEY } from '@/lib/lead'
import { cn } from '@/lib/utils'
import { setScrollLocked } from './smooth-scroll'

type Phase = 'loading' | 'ready' | 'impact' | 'exit' | 'gone'

/** A synthesized plate-drop: sub boom, crack of noise and a ringing steel overtone. No audio file to load. */
function playImpact() {
  const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
  if (!AudioCtx) return
  const ctx = new AudioCtx()
  const now = ctx.currentTime + 0.02

  const comp = ctx.createDynamicsCompressor()
  comp.threshold.value = -10
  comp.ratio.value = 6
  const master = ctx.createGain()
  master.gain.value = 0.95
  master.connect(comp).connect(ctx.destination)

  const sub = ctx.createOscillator()
  sub.type = 'sine'
  sub.frequency.setValueAtTime(150, now)
  sub.frequency.exponentialRampToValueAtTime(34, now + 1.1)
  const subGain = ctx.createGain()
  subGain.gain.setValueAtTime(0.0001, now)
  subGain.gain.exponentialRampToValueAtTime(1, now + 0.012)
  subGain.gain.exponentialRampToValueAtTime(0.0001, now + 1.9)
  sub.connect(subGain).connect(master)
  sub.start(now)
  sub.stop(now + 2)

  const length = Math.floor(ctx.sampleRate * 0.6)
  const buffer = ctx.createBuffer(1, length, ctx.sampleRate)
  const data = buffer.getChannelData(0)
  for (let i = 0; i < length; i++) data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / length, 4)
  const noise = ctx.createBufferSource()
  noise.buffer = buffer
  const lowpass = ctx.createBiquadFilter()
  lowpass.type = 'lowpass'
  lowpass.frequency.setValueAtTime(6000, now)
  lowpass.frequency.exponentialRampToValueAtTime(220, now + 0.45)
  const noiseGain = ctx.createGain()
  noiseGain.gain.value = 0.7
  noise.connect(lowpass).connect(noiseGain).connect(master)
  noise.start(now)

  ;[196, 293.7, 466.2, 739].forEach((freq, i) => {
    const osc = ctx.createOscillator()
    osc.type = 'triangle'
    osc.frequency.value = freq
    const g = ctx.createGain()
    g.gain.setValueAtTime(0.0001, now)
    g.gain.exponentialRampToValueAtTime(0.09 / (i + 1), now + 0.006)
    g.gain.exponentialRampToValueAtTime(0.0001, now + 1.4 + i * 0.25)
    osc.connect(g).connect(master)
    osc.start(now)
    osc.stop(now + 2.4)
  })

  window.setTimeout(() => ctx.close(), 3000)
}

export function IntroSplash() {
  const [phase, setPhase] = useState<Phase>('loading')
  const enterRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (document.documentElement.classList.contains('intro-skip')) {
      setPhase('gone')
      return
    }
    setScrollLocked(true)
    document.body.style.overflow = 'hidden'
    const t = window.setTimeout(() => setPhase('ready'), 1500)
    return () => window.clearTimeout(t)
  }, [])

  useEffect(() => {
    if (phase === 'ready') enterRef.current?.focus({ preventScroll: true })
  }, [phase])

  const finish = () => {
    setPhase('gone')
    setScrollLocked(false)
    document.body.style.overflow = ''
    try {
      sessionStorage.setItem(INTRO_STORAGE_KEY, '1')
    } catch {}
    window.dispatchEvent(new Event(INTRO_DONE_EVENT))
  }

  const enter = (withSound: boolean) => {
    if (phase !== 'ready') return
    if (withSound) playImpact()
    setPhase('impact')
    window.setTimeout(() => {
      document.documentElement.classList.add('intro-done')
      setPhase('exit')
    }, 650)
    window.setTimeout(finish, 650 + 1300)
  }

  if (phase === 'gone') return null

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Welcome to The Fit Garage"
      className={cn('splash fixed inset-0 z-[100] flex flex-col', phase === 'impact' && 'splash-impact', phase === 'exit' && 'splash-exit')}
    >
      <div className="splash-door absolute inset-0" aria-hidden="true" />
      <div className="splash-flash pointer-events-none absolute inset-0" aria-hidden="true" />

      <div className="splash-content relative flex flex-1 flex-col items-center justify-center gap-10 px-6 text-center">
        <p className="splash-fade text-xs font-semibold uppercase tracking-[0.5em] text-muted-foreground">Raichur &middot; Est. on iron</p>

        <div className="splash-logo flex flex-col items-center leading-[0.82]">
          <span className="font-display text-[clamp(3.5rem,14vw,10rem)] uppercase tracking-tight text-foreground">The Fit</span>
          <span className="text-glow font-display text-[clamp(4.5rem,19vw,14rem)] uppercase tracking-tight text-primary">Garage</span>
        </div>

        <div className="flex h-28 flex-col items-center justify-start gap-5">
          {phase === 'loading' ? (
            <div className="flex w-56 flex-col items-center gap-3" aria-live="polite">
              <div className="h-px w-full overflow-hidden bg-border">
                <div className="splash-bar h-full bg-primary" />
              </div>
              <span className="text-[11px] uppercase tracking-[0.4em] text-muted-foreground">Loading the floor</span>
            </div>
          ) : (
            <>
              <button
                ref={enterRef}
                type="button"
                onClick={() => enter(true)}
                className="btn-glow splash-fade group inline-flex h-14 items-center gap-3 rounded-sm bg-primary px-9 text-sm font-semibold uppercase tracking-[0.2em] text-primary-foreground"
              >
                <Volume2 className="size-4" aria-hidden="true" />
                Enter the garage
              </button>
              <button
                type="button"
                onClick={() => enter(false)}
                className="splash-fade inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-muted-foreground transition-colors hover:text-foreground"
                style={{ animationDelay: '0.15s' }}
              >
                <VolumeX className="size-3.5" aria-hidden="true" />
                Enter silently
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
