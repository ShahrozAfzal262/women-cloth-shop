import { useEffect, useRef, useState } from 'react'
import { products, money } from '../data/data.js'
import { lenis } from '../lib/lenis.js'

// Full-figure cut-outs only (the close-up photo has no full figure to cut out).
// `h` evens out photos that are cropped at the knee so heads line up.
const fit = { 'rust-paisley': 0.8, 'ivory-navy': 0.8, 'ivory-embroidered': 0.84, 'blush-chiffon': 0.98 }
const looks = products.filter((x) => x.id !== 'emerald-lawn').map((x) => ({ ...x, h: fit[x.id] || 1 }))
const N = looks.length
const STEP = (21 * Math.PI) / 180 // angle between neighbours on the ring: small, so figures stand shoulder to shoulder
const START = 2 // figure in front before any scrolling
const TILT = (78 * Math.PI) / 180 // how far the stage disc is tipped back from facing the viewer

export default function Hero({ onChoose }) {
  const box = useRef(null)
  const stage = useRef(null)
  const figs = useRef([])
  const [front, setFront] = useState(START)

  useEffect(() => {
    let raf, pos = START, lastFront = -1
    // scroll progress through the pinned hero turns the ring; nothing moves until the page is scrolled
    const target = () => {
      const r = box.current.getBoundingClientRect()
      const p = Math.min(1, Math.max(0, -r.top / Math.max(1, r.height - window.innerHeight)))
      return START + p * (N - 1)
    }
    const loop = () => {
      pos += (target() - pos) * 0.09
      const w = stage.current.clientWidth
      const R = Math.max(170, w * 0.36)
      // the stage is a disc tipped back by TILT; seen from the front it is an ellipse R wide and R*cos(TILT) deep
      const ry = R * Math.cos(TILT)
      const el = stage.current
      el.style.setProperty('--R', `${R.toFixed(1)}px`)
      el.style.setProperty('--turn', `${(-pos * STEP).toFixed(4)}rad`)
      el.style.setProperty('--prog', (((pos - START) % N + N) % N / (N - 1)).toFixed(4))
      let best = -2, bi = 0
      figs.current.forEach((f, i) => {
        if (!f) return
        let d = (((i - pos) % N) + N) % N // wrap round so the line never runs out
        if (d > N / 2) d -= N
        const a = d * STEP
        const z = Math.cos(a)
        const x = Math.sin(a) * R
        const side = Math.min(1, Math.abs(a) / (Math.PI / 2)) // 0 front .. 1 edge of the visible half
        // small at the sides of the ring, growing as it turns to the centre; the front figure is largest
        const s = 0.52 + Math.pow(Math.max(0, z), 3) * 0.58
        // feet stand on the rim of the disc: nearer figures stand lower on screen
        f.style.transform = `translate3d(calc(${x.toFixed(1)}px - 50%), ${(z * ry).toFixed(1)}px, 0) scale(${s.toFixed(3)})`
        f.style.zIndex = Math.round(z * 100) + 100
        // only the front half of the ring shows; figures fade out before they turn to the back
        f.style.opacity = Math.max(0, 1 - Math.max(0, side - 0.55) / 0.35).toFixed(3)
        f.style.filter = `saturate(${(1 - side * 0.35).toFixed(3)}) brightness(${(1 - side * 0.05).toFixed(3)})`
        f.style.visibility = Math.abs(a) > Math.PI / 2 ? 'hidden' : 'visible'
        if (z > best) { best = z; bi = i }
      })
      if (bi !== lastFront) { lastFront = bi; setFront(bi) }
      raf = requestAnimationFrame(loop)
    }
    loop()
    return () => cancelAnimationFrame(raf)
  }, [])

  // arrows and clicks scroll the page to the matching turn of the ring
  const goTo = (i) => {
    const steps = (((i - START) % N) + N) % N // 0 .. N-1 turns past the starting figure
    const el = box.current
    const range = el.offsetHeight - window.innerHeight
    const p = steps / (N - 1)
    lenis.scrollTo(el.offsetTop + p * range, { duration: 1.2 })
  }
  const cur = looks[front]
  const click = (x, i) => (i === front ? onChoose(x) : goTo(i))

  return (
    <section id="top" className="hero-wrap" ref={box}>
      <div className="hero">
        <div className="hero-copy">
          <p className="kicker rise" style={{ '--d': '.2s' }}><span className="dot" /> Winter collection 2026</p>
          <h1 className="split">
            {['Hand block', 'and loom,', 'made to be', 'lived in.'].map((l, i) => (
              <span className="line" key={l}><span style={{ '--d': `${0.3 + i * 0.09}s` }}>{i === 1 ? <>and <em>loom,</em></> : l}</span></span>
            ))}
          </h1>
          <p className="lede rise" style={{ '--d': '.75s' }}>Printed, woven and finished by hand in small batches. Clothes with colour that lasts, cut to be worn on repeat.</p>
          <div className="hero-cta rise" style={{ '--d': '.85s' }}>
            <button className="pill dark" onClick={() => onChoose(cur)}>Choose size</button>
            <div className="counter">
              <button className="round" onClick={() => goTo(front - 1)} aria-label="Previous">&lsaquo;</button>
              <span className="count">
                <span><b>{String(front + 1).padStart(2, '0')}</b> / {String(N).padStart(2, '0')}</span>
                <i className="count-bar"><i style={{ transform: `scaleX(${(front + 1) / N})` }} /></i>
              </span>
              <button className="round" onClick={() => goTo(front + 1)} aria-label="Next">&rsaquo;</button>
            </div>
          </div>
          <a href="#new" className="chip on rise" style={{ '--d': '.95s' }}>Co-ord Sets <span>{N}</span></a>
        </div>

        <div className="carousel rise" style={{ '--d': '.35s' }} ref={stage}>
          {/* the round stage the figures stand on; it turns with them */}
          <div className="stage-disc" aria-hidden="true"><i className="stage-rings" /></div>
          {looks.map((x, i) => (
            <figure key={x.id} ref={(r) => (figs.current[i] = r)} className={'cfig' + (i === front ? ' front' : '') + (x.h < 0.9 ? ' crop' : '')} style={{ '--h': x.h }} onClick={() => click(x, i)}>
              <img src={x.cut} alt={x.name} draggable="false" />
              <span className="ctag">{money(x.price)}</span>
            </figure>
          ))}
          <div className="carousel-name" key={cur.id}>
            <small>{cur.type} · {cur.fabric}</small>
            <strong>{cur.name}</strong>
          </div>
        </div>
        <a className="scroll-cue" href="#new"><span /> Scroll to turn</a>
      </div>
    </section>
  )
}
