import Lenis from '@studio-freight/lenis'

let lenis: Lenis | null = null

export function setupSmoothScroll() {
  if (typeof window === 'undefined') return null
  if (lenis) return lenis

  lenis = new Lenis({
    duration: 1.2,
    smoothWheel: true,
    smoothTouch: true,
    direction: 'vertical',
    gestureDirection: 'vertical',
    wheelMultiplier: 1,
  })

  function raf(time: number) {
    lenis!.raf(time)
    requestAnimationFrame(raf)
  }
  requestAnimationFrame(raf)

  return lenis
}
