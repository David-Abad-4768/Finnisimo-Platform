import { useEffect, useRef, type ReactNode } from 'react'
import Lenis from 'lenis'

interface SmoothScrollProviderProps {
  pathname: string
  hash?: string
  children: ReactNode
}

function getHeaderOffset(): number {
  const header = document.querySelector('header')
  const h = header ? Math.min(header.getBoundingClientRect().height, 72) : 64
  return -(Math.round(h) + 12)
}

function scrollToElement(
  el: HTMLElement,
  lenis: Lenis | null,
  duration = 0.95,
) {
  const offset = getHeaderOffset()
  if (lenis) {
    lenis.scrollTo(el, {
      offset,
      duration,
      easing: (t) => 1 - Math.pow(1 - t, 4),
    })
  } else {
    const top = Math.max(0, el.getBoundingClientRect().top + window.scrollY + offset)
    window.scrollTo({ top, behavior: 'smooth' })
  }
}

export function SmoothScrollProvider({
  pathname,
  hash = '',
  children,
}: SmoothScrollProviderProps) {
  const lenisRef = useRef<Lenis | null>(null)

  useEffect(() => {
    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches

    let lenis: Lenis | null = null
    if (!reducedMotion) {
      lenis = new Lenis({
        lerp: 0.085,
        smoothWheel: true,
        syncTouch: false,
        wheelMultiplier: 0.95,
        autoRaf: true,
      })
      lenisRef.current = lenis
    }

    const handleAnchorClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null
      const anchor = target?.closest('a[href]') as HTMLAnchorElement | null
      if (!anchor) return

      const rawHref = anchor.getAttribute('href')
      if (!rawHref) return

      // Handle both "#section" and "/#section" when already on "/"
      let targetHash = ''
      if (rawHref.startsWith('#') && rawHref.length > 1) {
        targetHash = rawHref
      } else if (
        rawHref.startsWith('/#') &&
        rawHref.length > 2 &&
        window.location.pathname === '/'
      ) {
        targetHash = rawHref.slice(1)
      }

      if (!targetHash) return
      const destination = document.querySelector(targetHash) as HTMLElement | null
      if (!destination) return

      event.preventDefault()
      window.history.pushState(null, '', targetHash)
      scrollToElement(destination, lenisRef.current, 1.0)
    }

    document.addEventListener('click', handleAnchorClick)

    return () => {
      document.removeEventListener('click', handleAnchorClick)
      if (lenis) {
        lenis.destroy()
      }
      lenisRef.current = null
    }
  }, [])

  // Handle route and hash changes cleanly (support cross-route hash or reset to top)
  useEffect(() => {
    const normalizedHash = hash
      ? hash.startsWith('#')
        ? hash
        : `#${hash}`
      : window.location.hash

    if (normalizedHash && normalizedHash.length > 1) {
      const attemptScroll = () => {
        const el = document.querySelector(normalizedHash) as HTMLElement | null
        if (el) {
          scrollToElement(el, lenisRef.current, 0.85)
          return true
        }
        return false
      }

      if (!attemptScroll()) {
        const rafId = window.requestAnimationFrame(() => {
          attemptScroll()
        })
        return () => window.cancelAnimationFrame(rafId)
      }
      return
    }

    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true })
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' })
    }
  }, [pathname, hash])

  return <>{children}</>
}
