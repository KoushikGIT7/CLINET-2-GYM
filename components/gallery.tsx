'use client'

import Image from 'next/image'
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { galleryCategories, galleryImages } from '@/lib/site'
import { cn } from '@/lib/utils'
import { DisplayHeading, Eyebrow } from './section-heading'
import { setScrollLocked } from './smooth-scroll'

type Filter = 'All' | (typeof galleryCategories)[number]

export function Gallery() {
  const [filter, setFilter] = useState<Filter>('All')
  const [index, setIndex] = useState<number | null>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const lastTrigger = useRef<HTMLElement | null>(null)

  const items = useMemo(() => (filter === 'All' ? galleryImages : galleryImages.filter((g) => g.category === filter)), [filter])
  const count = items.length

  const close = useCallback(() => {
    setIndex(null)
    lastTrigger.current?.focus()
  }, [])
  const step = useCallback((d: number) => setIndex((i) => (i === null ? i : (i + d + count) % count)), [count])

  useEffect(() => {
    const open = index !== null
    setScrollLocked(open)
    document.body.style.overflow = open ? 'hidden' : ''
    if (!open) return
    closeRef.current?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close()
      if (e.key === 'ArrowRight') step(1)
      if (e.key === 'ArrowLeft') step(-1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [index, close, step])

  const current = index !== null ? items[index] : null

  return (
    <section id="gallery" className="overflow-x-clip border-t border-border py-24 md:py-40">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="mb-12 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div className="flex flex-col gap-6">
            <Eyebrow>Gallery</Eyebrow>
            <DisplayHeading lines={['Inside', 'the garage.']} />
          </div>
          <div data-reveal="" role="group" aria-label="Filter photos" className="flex flex-wrap gap-2">
            {(['All', ...galleryCategories] as Filter[]).map((c) => (
              <button
                key={c}
                type="button"
                aria-pressed={filter === c}
                onClick={() => setFilter(c)}
                className={cn(
                  'h-10 rounded-full border px-5 text-sm font-medium uppercase tracking-[0.14em] transition-colors',
                  filter === c ? 'border-primary bg-primary text-primary-foreground' : 'border-border text-muted-foreground hover:text-foreground',
                )}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        <ul className="grid auto-rows-[180px] grid-flow-dense grid-cols-2 gap-3 md:auto-rows-[230px] md:grid-cols-4 md:gap-4">
          {items.map((img, i) => (
            <li key={`${filter}-${img.src}`} className={cn('tile-in', img.span)} style={{ animationDelay: `${i * 60}ms` }}>
              <button
                type="button"
                onClick={(e) => {
                  lastTrigger.current = e.currentTarget
                  setIndex(i)
                }}
                className="group relative block size-full overflow-hidden rounded-md bg-card"
                aria-label={`Open photo: ${img.title}`}
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  sizes="(min-width: 768px) 50vw, 100vw"
                  quality={85}
                  style={{ objectPosition: img.position }}
                  className="object-cover transition-transform duration-[1400ms] ease-[var(--ease-out-expo)] group-hover:scale-[1.06]"
                />
                <span className="absolute inset-0 bg-gradient-to-t from-background/85 via-background/0 to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-100" />
                <span className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-3 text-left">
                  <span className="flex flex-col gap-1">
                    <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-primary">{img.category}</span>
                    <span className="font-display text-lg uppercase leading-none text-foreground md:text-2xl">{img.title}</span>
                  </span>
                  <span className="flex size-10 shrink-0 translate-y-2 items-center justify-center rounded-full bg-primary text-primary-foreground opacity-0 transition-[opacity,transform] duration-500 ease-[var(--ease-out-expo)] group-hover:translate-y-0 group-hover:opacity-100">
                    <Maximize2 className="size-4" aria-hidden="true" />
                  </span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      {current && index !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Photo ${index + 1} of ${count}`}
          className="lightbox-in fixed inset-0 z-[70] flex flex-col bg-background/95 backdrop-blur-xl"
          onClick={close}
        >
          <div className="flex items-center justify-between px-5 py-4 md:px-8">
            <p className="font-display text-xl tabular-nums text-foreground">
              {String(index + 1).padStart(2, '0')}
              <span className="text-muted-foreground"> / {String(count).padStart(2, '0')}</span>
            </p>
            <button
              ref={closeRef}
              type="button"
              onClick={close}
              aria-label="Close gallery"
              className="flex size-11 items-center justify-center rounded-full border border-border text-foreground transition-colors hover:border-foreground"
            >
              <X className="size-5" aria-hidden="true" />
            </button>
          </div>

          <div className="relative flex flex-1 items-center justify-center px-5 pb-6 md:px-20" onClick={(e) => e.stopPropagation()}>
            <div key={current.src} className="lightbox-in relative h-full w-full">
              <Image src={current.src} alt={current.alt} fill sizes="100vw" quality={90} className="object-contain" />
            </div>
            <button
              type="button"
              onClick={() => step(-1)}
              aria-label="Previous photo"
              className="absolute left-3 flex size-12 items-center justify-center rounded-full border border-border bg-background/70 text-foreground transition-colors hover:border-primary md:left-6"
            >
              <ChevronLeft className="size-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => step(1)}
              aria-label="Next photo"
              className="absolute right-3 flex size-12 items-center justify-center rounded-full border border-border bg-background/70 text-foreground transition-colors hover:border-primary md:right-6"
            >
              <ChevronRight className="size-5" aria-hidden="true" />
            </button>
          </div>
          <p className="px-5 pb-6 text-center text-sm text-muted-foreground md:px-8">
            <span className="text-foreground">{current.title}</span> &mdash; {current.alt}
          </p>
        </div>
      )}
    </section>
  )
}
