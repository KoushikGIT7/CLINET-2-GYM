'use client'

import { Menu, Phone, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { openLead } from '@/lib/lead'
import { navLinks, site } from '@/lib/site'
import { cn } from '@/lib/utils'
import { scrollToHash, setScrollLocked } from './smooth-scroll'

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setScrollLocked(open)
    document.body.style.overflow = open ? 'hidden' : ''
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const go = (hash: string) => {
    setOpen(false)
    requestAnimationFrame(() => scrollToHash(hash))
  }

  return (
    <>
      <header
        className={cn(
          'fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-500',
          scrolled || open
            ? 'border-b border-border bg-background/85 backdrop-blur-md'
            : 'border-b border-transparent bg-transparent',
        )}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 md:px-8">
          <a href="#top" className="flex items-baseline gap-2" aria-label="The Fit Garage, back to top">
            <span className="font-display text-xl uppercase tracking-wide text-foreground">The Fit</span>
            <span className="font-display text-xl uppercase tracking-wide text-primary">Garage</span>
          </a>

          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-8">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="group relative text-sm font-medium uppercase tracking-[0.14em] text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {link.label}
                    <span className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-primary transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:scale-x-100" />
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={site.phoneHref}
              className="hidden items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground md:flex"
            >
              <Phone className="size-4" aria-hidden="true" />
              {site.phoneDisplay}
            </a>
            <button
              type="button"
              onClick={() => openLead('header')}
              className="btn-glow hidden h-10 items-center rounded-sm bg-primary px-5 text-sm font-semibold uppercase tracking-[0.12em] text-primary-foreground hover:-translate-y-0.5 sm:flex"
            >
              Free trial
            </button>
            <button
              type="button"
              className="flex size-10 items-center justify-center rounded-sm border border-border text-foreground lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-nav"
              aria-label={open ? 'Close menu' : 'Open menu'}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
            </button>
          </div>
        </div>
      </header>

      <div
        id="mobile-nav"
        className={cn(
          'fixed inset-x-0 top-16 bottom-0 z-[49] overflow-y-auto bg-background transition-[clip-path] duration-700 ease-[var(--ease-in-out-quart)] lg:hidden',
          open ? '[clip-path:inset(0_0_0_0)]' : 'pointer-events-none [clip-path:inset(0_0_100%_0)]',
        )}
        aria-hidden={!open}
        inert={!open}
      >
        <nav aria-label="Mobile" className="flex min-h-full flex-col justify-between px-5 pt-8 pb-10">
          <ul className="flex flex-col">
            {navLinks.map((link, i) => (
              <li key={link.href} className="border-b border-border">
                <button
                  type="button"
                  onClick={() => go(link.href)}
                  className={cn(
                    'flex w-full items-baseline justify-between py-4 text-left font-display text-4xl uppercase text-foreground transition-[opacity,transform] duration-700 ease-[var(--ease-out-expo)]',
                    open ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0',
                  )}
                  style={{ transitionDelay: open ? `${120 + i * 50}ms` : '0ms' }}
                >
                  {link.label}
                </button>
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-col gap-3">
            <button
              type="button"
              onClick={() => {
                setOpen(false)
                openLead('mobile-nav')
              }}
              className="h-14 rounded-sm bg-primary text-base font-semibold uppercase tracking-[0.14em] text-primary-foreground"
            >
              Book a free trial
            </button>
            <a
              href={site.phoneHref}
              className="flex h-14 items-center justify-center gap-2 rounded-sm border border-border text-base font-semibold text-foreground"
            >
              <Phone className="size-4" aria-hidden="true" /> Call {site.phoneDisplay}
            </a>
          </div>
        </nav>
      </div>
    </>
  )
}
