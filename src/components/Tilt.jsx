import { useRef } from 'react'

export default function Tilt({ children, className = '', style, max = 7 }) {
  const r = useRef(null)
  const move = (e) => {
    const el = r.current
    const b = el.getBoundingClientRect()
    const x = (e.clientX - b.left) / b.width - 0.5
    const y = (e.clientY - b.top) / b.height - 0.5
    el.style.setProperty('--rx', `${-y * max}deg`)
    el.style.setProperty('--ry', `${x * max}deg`)
    el.style.setProperty('--mx', `${(x + 0.5) * 100}%`)
    el.style.setProperty('--my', `${(y + 0.5) * 100}%`)
  }
  const leave = () => { r.current.style.setProperty('--rx', '0deg'); r.current.style.setProperty('--ry', '0deg') }
  return <div ref={r} className={'tilt ' + className} style={style} onPointerMove={move} onPointerLeave={leave}>{children}</div>
}
