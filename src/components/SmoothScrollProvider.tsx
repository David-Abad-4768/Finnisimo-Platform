import { useEffect, useRef, type ReactNode } from 'react'
import Lenis from 'lenis'

interface SmoothScrollProviderProps {
  pathname: string
  children: ReactNode
}

const STICKY_HEADER_OFFSET = -76

export function SmoothScrollProvider({
  pathname,
  children,
}: SmoothScrollProviderProps) {
  const lenisRef = useRef<Lenis | null>(null)

  useEffect(() => {
    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches
    if (reducedMotion) return

    const lenis = new Lenis({
      lerp: 0.085,
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.4,
      autoRaf: true,
    })

    lenisRef.current = lenis

    const handleAnchorClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null
      const anchor = target?.closest('a[href]') as HTMLAnchorElement | null
      if (!anchor) return

      const rawHref = anchor.getAttribute('href')
      if (!rawHref) return

      // Handle both "#section" and "/#section" when already on "/"
      let hash = ''
      if (rawHref.startsWith('#') && rawHref.length > 1) {
        hash = rawHref
      } else if (
        rawHref.startsWith('/#') &&
        rawHref.length > 2 &&
        window.location.pathname === '/'
      ) {
        hash = rawHref.slice(1)
      }

      if (!hash) return
      const destination = document.querySelector(hash) as HTMLElement | null
      if (!destination) return

      event.preventDefault()
      window.history.pushState(null, '', hash)
      lenis.scrollTo(destination, {
        offset: STICKY_HEADER_OFFSET,
        duration: 1.05,
        easing: (t) => 1 - Math.pow(1 - t, 4),
      })
    }

    document.addEventListener('click', handleAnchorClick)

    return () => {
      document.removeEventListener('click', handleAnchorClick)
      lenis.destroy()
      lenisRef.current = null
    }
  }, [])

  // Handle route changes cleanly (support hash or reset to top)
  useEffect(() => {
    const hash = window.location.hash
    if (hash && hash.length > 1) {
      const el = document.querySelector(hash) as HTMLElement | null
      if (el) {
        if (lenisRef.current) {
          lenisRef.current.scrollTo(el, {
            offset: STICKY_HEADER_OFFSET,
            duration: 0.9,
          })
        } else {
          el.scrollIntoView({ behavior: 'auto' })
        }
        return
      }
    }

    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true })
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' })
    }
  }, [pathname])

  return <>{children}</>
}
