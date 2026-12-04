import { useState } from 'react'
import { products, money, off } from '../data/data.js'

const picks = ['navy-heritage', 'bottle-green', 'gota-neck', 'lilac-bloom', 'ivory-navy', 'blush-chiffon', 'maroon-classic'].map((id) => products.find((x) => x.id === id))
const P = picks.length

const feats = [
  ['Live stock', 'What you see is what is on the shelf right now.', <path key="a" d="M3 12h4l3-8 4 16 3-8h4" />],
  ['Pay your way', 'Cards, bank transfer, JazzCash or cash on delivery.', <g key="b"><rect x="3" y="6" width="18" height="13" rx="2" /><path d="M3 10h18" /></g>],
  ['Return and swap', 'Free size swaps within 7 days, no questions.', <g key="c"><path d="M4 9h13l-3-3M20 15H7l3 3" /></g>],
]

export default function Spotlight({ onChoose, onView }) {
  const [i, setI] = useState(0)
  const x = picks[i]
  const go = (n) => setI(((n % P) + P) % P)
  // the featured set stands in front; the two sets before it wait behind, as in a shop window
  const slot = (k) => { const d = (k - i + P) % P; return d === 0 ? 'main' : d === P - 1 ? 'b1' : d === P - 2 ? 'b2' : d === 1 ? 'next' : 'off' }

  return (
    <section className="spot">
      <div className="spot-word reveal" aria-hidden="true">Every<br />Day</div>
      <div className="spot-grid">
        <div className="spot-stage reveal">
          {picks.map((p, k) => (
            <figure key={p.id} className={'sfig ' + slot(k)} onClick={() => go(k)}>
              <img src={p.pic} alt={p.name} draggable="false" />
            </figure>
          ))}
          <div className="spot-floor" />
          <div className="spot-arrows arrows">
            <button className="round" onClick={() => go(i - 1)} aria-label="Previous">&larr;</button>
            <button className="round" onClick={() => go(i + 1)} aria-label="Next">&rarr;</button>
          </div>
          <span className="spot-num">{String(i + 1).padStart(2, '0')}<small>/{String(P).padStart(2, '0')}</small></span>
        </div>
        <div className="spot-info reveal">
          <div className="spot-card" key={x.id}>
            <div className="spot-top"><p className="kicker">In this set</p><span>{String(i + 1).padStart(2, '0')} / {String(P).padStart(2, '0')}</span></div>
            <h2>{x.name}</h2>
            <div className="price"><strong>{money(x.price)}</strong><s>{money(x.was)}</s><span>Save {off(x)}%</span></div>
            <p className="note">{x.note}</p>
            <div className="pieces">{x.pieces.map((pc) => <span key={pc}>{pc}</span>)}<span className="dim">{x.sizes.length} sizes · {x.sizes[0]}–{x.sizes[x.sizes.length - 1]}</span></div>
            <dl>
              <div><dt>Fabric</dt><dd>{x.fabric}</dd></div>
              <div><dt>Sizes</dt><dd>{x.sizes[0]} – {x.sizes[x.sizes.length - 1]}</dd></div>
              <div><dt>In stock</dt><dd><i className="live" /> Yes, ships in 2 days</dd></div>
            </dl>
            <div className="spot-actions">
              <button className="pill line" onClick={() => onView(x)}>View in 3D</button>
              <button className="pill dark" onClick={() => onChoose(x)}>Choose size</button>
            </div>
          </div>
        </div>
      </div>
      <div className="feats">
        {feats.map(([t, d, ic], k) => (
          <div className="feat reveal" key={t} style={{ '--d': `${k * 0.1}s` }}>
            <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">{ic}</svg>
            <div><h4>{t}</h4><p>{d}</p></div>
          </div>
        ))}
      </div>
    </section>
  )
}
