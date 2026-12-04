import { journal, byId } from '../data/data.js'
import Tilt from './Tilt.jsx'

export default function Journal() {
  return (
    <section id="journal" className="journal">
      <div className="head reveal">
        <p className="kicker">Journal</p>
        <h2>Notes from the <em>studio</em></h2>
      </div>
      <div className="jgrid">
        {journal.map((j, i) => (
          <Tilt key={j.title} className="jcard reveal" style={{ '--d': `${i * 0.1}s` }} max={4}>
            <div className="jimg"><img src={byId(j.id).img} alt="" loading="lazy" /></div>
            <small>0{i + 1} · 4 min read</small>
            <h3>{j.title}</h3>
            <p>{j.text}</p>
            <a href="#journal" className="more">Read story <span>&rarr;</span></a>
          </Tilt>
        ))}
      </div>
    </section>
  )
}
