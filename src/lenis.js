import Lenis from 'lenis'
const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
export const lenis = new Lenis({ lerp: 0.085, wheelMultiplier: 0.9, anchors: true, smoothWheel: !calm })
const raf = (t) => { lenis.raf(t); requestAnimationFrame(raf) }
requestAnimationFrame(raf)
