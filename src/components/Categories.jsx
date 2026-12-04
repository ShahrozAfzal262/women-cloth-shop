import { categories, byId } from '../data/data.js'
import Tilt from './Tilt.jsx'

export default function Categories() {
  return (
    <section id="collections" className="cats">
      <div className="head reveal">
        <p className="kicker">Shop by category</p>
        <h2>Find your <em>set</em></h2>
      </div>
      <div className="bento">
        {categories.map((c, i) => {
          const x = byId(c.id)
          return (
            <Tilt key={c.title} className={'cat reveal' + (c.big ? ' big' : '')} style={{ '--d': `${i * 0.08}s`, '--tint': c.tint }}>
              <a href="#new">
                <span className="cat-ico" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                <img src={x.pic} alt={x.name} loading="lazy" draggable="false" />
                <div className="cap">
                  <small>{c.sub}</small>
                  <h3>{c.title}</h3>
                  <span className="cat-go">Shop now <i>&rarr;</i></span>
                </div>
              </a>
            </Tilt>
          )
        })}
      </div>
    </section>
  )
}
