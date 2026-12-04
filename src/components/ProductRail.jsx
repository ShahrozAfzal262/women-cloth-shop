import { useRef } from 'react'
import { products, money, off } from '../data/data.js'

export default function ProductRail({ onChoose, liked, toggleLike }) {
  const rail = useRef(null)
  const scroll = (d) => rail.current.scrollBy({ left: d * rail.current.clientWidth * 0.7, behavior: 'smooth' })
  return (
    <section id="new" className="rail-sec">
      <div className="head row reveal">
        <div>
          <p className="kicker">New in</p>
          <h2>Fresh off the <em>block</em></h2>
        </div>
        <div className="arrows">
          <button className="round" onClick={() => scroll(-1)} aria-label="Scroll left">&larr;</button>
          <button className="round" onClick={() => scroll(1)} aria-label="Scroll right">&rarr;</button>
        </div>
      </div>
      <div className="rail" ref={rail}>
        {products.map((x, i) => (
          <article key={x.id} className="card reveal" style={{ '--d': `${(i % 5) * 0.07}s` }}>
            <div className="ph" onClick={() => onChoose(x)}>
              <img src={x.pic} alt={x.name} loading="lazy" draggable="false" className={x.cut ? "" : "full"} />
              <span className="badge">-{off(x)}%</span>
              <button className={'heart' + (liked.includes(x.id) ? ' on' : '')} onClick={(e) => { e.stopPropagation(); toggleLike(x.id) }} aria-label="Save">
                <svg viewBox="0 0 24 24" width="16" height="16"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z" /></svg>
              </button>
              <span className="quick">Quick view</span>
            </div>
            <div className="info">
              <h3>{x.name}</h3>
              <p className="meta">{x.fabric} · {x.type}</p>
              <div className="buy">
                <span><strong>{money(x.price)}</strong><s>{money(x.was)}</s></span>
                <button className="pill line sm" onClick={() => onChoose(x)}>Add</button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
