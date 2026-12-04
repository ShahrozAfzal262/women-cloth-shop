import { fabrics } from '../data/data.js'

export default function Marquee() {
  const row = [...fabrics, ...fabrics]
  return (
    <div className="marquee" aria-label="Our fabrics">
      <div className="track">
        {[0, 1].map((k) => (
          <div className="set" key={k} aria-hidden={k === 1}>
            {row.map((f, i) => <span key={i}>{f}<i>✦</i></span>)}
          </div>
        ))}
      </div>
    </div>
  )
}
