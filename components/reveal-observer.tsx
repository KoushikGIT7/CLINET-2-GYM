'use client'

import { useEffect } from 'react'

const SELECTOR = '[data-reveal],[data-reveal-lines],[data-reveal-curtain]'

function markVisible(el: Element) {
  if (el.hasAttribute('data-reveal') && el.getAttribute('data-reveal') !== 'visible') {
    el.setAttribute('data-reveal', 'visible')
  }
  if (el.hasAttribute('data-reveal-lines') && el.getAttribute('data-reveal-lines') !== 'visible') {
    el.setAttribute('data-reveal-lines', 'visible')
  }
  if (el.hasAttribute('data-reveal-curtain') && el.getAttribute('data-reveal-curtain') !== 'visible') {
    el.setAttribute('data-reveal-curtain', 'visible')
  }
}

/** One shared observer for every reveal on the page, with viewport & scroll fallbacks so no section stays hidden. */
export function RevealObserver() {
  useEffect(() => {
    const revealInOrAboveView = () => {
      const thresholdY = window.innerHeight + 120
      document.querySelectorAll(SELECTOR).forEach((el) => {
        const rect = el.getBoundingClientRect()
        if (rect.top <= thresholdY) {
          markVisible(el)
        }
      })
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting || entry.boundingClientRect.top <= window.innerHeight + 120) {
            markVisible(entry.target)
            observer.unobserve(entry.target)
          }
        }
      },
      { rootMargin: '0px 0px 120px 0px', threshold: 0 },
    )

    const observeAll = () => {
      document.querySelectorAll(SELECTOR).forEach((el) => {
        const rect = el.getBoundingClientRect()
        if (rect.top <= window.innerHeight + 120) {
          markVisible(el)
        } else {
          observer.observe(el)
        }
      })
    }

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const updateScrollShifts = () => {
      if (reduceMotion) return
      const vh = window.innerHeight || 1
      const center = vh / 2
      document.querySelectorAll<HTMLElement>('[data-scroll-shift]').forEach((el) => {
        const rect = el.getBoundingClientRect()
        if (rect.bottom < -120 || rect.top > vh + 120) return
        const elCenter = rect.top + rect.height / 2
        const normalized = Math.max(-1, Math.min(1, (elCenter - center) / (vh * 0.75)))
        el.style.setProperty('--sy', normalized.toFixed(3))
      })
    }

    observeAll()
    updateScrollShifts()

    let raf = 0
    const onScrollOrResize = () => {
      if (raf) return
      raf = window.requestAnimationFrame(() => {
        raf = 0
        revealInOrAboveView()
        updateScrollShifts()
      })
    }

    const mutationObserver = new MutationObserver(() => {
      observeAll()
    })
    mutationObserver.observe(document.body, { childList: true, subtree: true })

    window.addEventListener('scroll', onScrollOrResize, { passive: true })
    window.addEventListener('resize', onScrollOrResize, { passive: true })

    return () => {
      observer.disconnect()
      mutationObserver.disconnect()
      window.removeEventListener('scroll', onScrollOrResize)
      window.removeEventListener('resize', onScrollOrResize)
      if (raf) window.cancelAnimationFrame(raf)
    }
  }, [])

  return null
}
