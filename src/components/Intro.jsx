import { useEffect, useState } from 'react'
import { products } from '../data/data.js'

export default function Intro() {
  const [n, setN] = useState(0)
  const [gone, setGone] = useState(false)
  useEffect(() => {
    let v = 0
    const t = setInterval(() => {
      v = Math.min(100, v + Math.ceil(Math.random() * 9))
      setN(v)
      if (v >= 100) { clearInterval(t); setTimeout(() => { setGone(true); document.documentElement.classList.add('ready') }, 250) }
    }, 45)
    return () => clearInterval(t)
  }, [])
  return (
    <div className={'intro' + (gone ? ' gone' : '')} aria-hidden="true">
      <div className="intro-imgs">
        {products.slice(0, 5).map((x, i) => <img key={x.id} src={x.img} alt="" style={{ '--i': i }} />)}
      </div>
      <div className="intro-logo">Block<em>&amp;</em>Loom</div>
      <div className="intro-n">{String(n).padStart(3, '0')}</div>
    </div>
  )
}
