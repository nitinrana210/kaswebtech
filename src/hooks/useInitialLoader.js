import { useEffect } from 'react'

export default function useInitialLoader() {
  useEffect(() => {
    const loader = document.getElementById('kas-boot-loader')
    if (!loader) return

    let cancelled = false
    let readyTimer, minimumTimer, exitTimer
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    // Wait for the committed route and its visible images, without blocking on
    // off-screen media or keeping the site hidden if a resource stalls.
    const visibleImages = [...document.images].filter((image) => {
      const rect = image.getBoundingClientRect()
      return rect.width > 0 && rect.height > 0 && rect.top < window.innerHeight && rect.bottom > 0
    })
    const ready = Promise.all([
      document.fonts.ready,
      ...visibleImages.map((image) => image.decode().catch(() => {})),
    ])
    const boundedReady = Promise.race([
      ready,
      new Promise((resolve) => { readyTimer = window.setTimeout(resolve, 4000) }),
    ])
    const minimum = new Promise((resolve) => {
      minimumTimer = window.setTimeout(resolve, reducedMotion ? 0 : Math.max(0, 650 - performance.now()))
    })

    Promise.all([boundedReady, minimum]).then(() => {
      if (cancelled) return
      window.clearTimeout(readyTimer)
      const root = document.getElementById('root')
      root.inert = false
      root.removeAttribute('aria-busy')
      document.documentElement.classList.remove('kas-is-loading')
      loader.classList.add('kas-loader--leaving')
      exitTimer = window.setTimeout(() => loader.remove(), reducedMotion ? 0 : 620)
    })

    return () => {
      cancelled = true
      window.clearTimeout(readyTimer)
      window.clearTimeout(minimumTimer)
      window.clearTimeout(exitTimer)
    }
  }, [])
}
