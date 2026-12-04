import { useEffect, useRef, useState } from 'react'
import { money } from '../data/data.js'

const SWING = 28 // degrees: the figure turns this far either way, so only the front is ever seen

// Shows the cut-out figure front-on with a gentle 3D sway; drag to tilt it.
export default function Viewer3D({ product, onClose, onChoose }) {
  const fig = useRef(null)
  const [noCut, setNoCut] = useState(false)
  const src = noCut || !product.cut ? product.img : product.cut

  useEffect(() => {
    let raf, t = 0, ry = 0, rx = 0, drag = null, hold = 0
    const loop = () => {
      if (drag) {
        hold = 90
      } else if (hold > 0) {
        hold--
      } else {
        t += 0.012
        ry += (Math.sin(t) * SWING * 0.7 - ry) * 0.05
        rx += (0 - rx) * 0.05
      }
      fig.current.style.transform = `rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`
      raf = requestAnimationFrame(loop)
    }
    loop()
    const el = fig.current.parentElement
    const down = (e) => { drag = { x: e.clientX, y: e.clientY, ry, rx } }
    const move = (e) => {
      if (!drag) return
      ry = Math.max(-SWING, Math.min(SWING, drag.ry + (e.clientX - drag.x) * 0.25))
      rx = Math.max(-10, Math.min(10, drag.rx - (e.clientY - drag.y) * 0.1))
    }
    const up = () => { if (drag) t = Math.asin(Math.max(-1, Math.min(1, ry / (SWING * 0.7)))); drag = null }
    el.addEventListener('pointerdown', down)
    window.addEventListener('pointermove', move)
    window.addEventListener('pointerup', up)
    const key = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', key)
    return () => { cancelAnimationFrame(raf); el.removeEventListener('pointerdown', down); window.removeEventListener('pointermove', move); window.removeEventListener('pointerup', up); window.removeEventListener('keydown', key) }
  }, [onClose])

  return (
    <div className="overlay v3d" onClick={onClose}>
      <div className="v3d-box" onClick={(e) => e.stopPropagation()}>
        <button className="x" onClick={onClose} aria-label="Close">×</button>
        <div className="v3d-stage">
          <div className="v3d-fig" ref={fig}>
            <img className={'face' + (src === product.img ? ' framed' : '')} src={src} alt={product.name} draggable="false" onError={() => setNoCut(true)} />
          </div>
          <div className="v3d-shadow" />
        </div>
        <div className="v3d-foot">
          <div><small>Drag to tilt</small><strong>{product.name}</strong><span>{money(product.price)}</span></div>
          <button className="pill dark" onClick={() => onChoose(product)}>Choose size</button>
        </div>
      </div>
    </div>
  )
}
