import Lenis from 'lenis'

let lenis: Lenis | null = null

export function setupSmoothScroll() {
  if (typeof window === 'undefined') return null
  if (lenis) return lenis

  lenis = new Lenis({
    duration: 1.2,
    smoothWheel: true,
    orientation: 'vertical',
    gestureOrientation: 'vertical',
    wheelMultiplier: 1,
    autoResize : true,
  })

  function raf(time: number) {
    lenis!.raf(time)
    requestAnimationFrame(raf)
  }
  requestAnimationFrame(raf)

  return lenis
}
