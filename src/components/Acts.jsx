import { useEffect, useRef, useState } from 'react'
import { acts, byId, money } from '../data/data.js'

export default function Acts({ onChoose }) {
  const box = useRef(null)
  const [act, setAct] = useState(0)
  useEffect(() => {
    let raf
    const tick = () => {
      const el = box.current
      if (el) {
        const r = el.getBoundingClientRect()
        const p = Math.min(1, Math.max(0, -r.top / Math.max(1, r.height - window.innerHeight)))
        el.style.setProperty('--ap', p)
        setAct(Math.min(acts.length - 1, Math.floor(p * acts.length * 0.999)))
      }
      raf = requestAnimationFrame(tick)
    }
    tick()
    return () => cancelAnimationFrame(raf)
  }, [])

  return (
    <section id="acts" className="acts" ref={box} style={{ height: `${acts.length * 100 + 40}vh` }}>
      <div className="acts-sticky">
        <p className="kicker acts-k">The collection, in three acts</p>
        <div className="acts-words">
          {acts.map((a, i) => (
            <h2 key={a.word} className={'word' + (i === act ? ' on' : i < act ? ' past' : '')} aria-hidden={i !== act}>
              {a.word.split(' ').map((w, wi) => (
                <b key={wi}>{w.split('').map((ch, j) => <span key={j} style={{ '--j': j + wi * 3 }}>{ch}</span>)}</b>
              ))}
            </h2>
          ))}
        </div>
        <div className="acts-copy">
          {acts.map((a, i) => (
            <div key={a.word} className={'copy' + (i === act ? ' on' : '')}>
              <small>{a.label} — 0{i + 1}</small>
              <p>{a.text}</p>
            </div>
          ))}
          <div className="acts-dots">{acts.map((a, i) => <i key={a.word} className={i === act ? 'on' : ''} />)}</div>
        </div>
        <div className="acts-figs">
          {acts.map((a, i) => (
            <div key={a.word} className={'group' + (i === act ? ' on' : i < act ? ' past' : '')}>
              {a.ids.map((id, j) => {
                const x = byId(id)
                return (
                  <figure key={id} className={'fig f' + j} style={{ '--j': j }} onClick={() => onChoose(x)}>
                    <img src={x.pic} alt={x.name} loading="lazy" draggable="false" />
                    <figcaption><span>{x.name}</span><b>{money(x.price)}</b></figcaption>
                  </figure>
                )
              })}
            </div>
          ))}
        </div>
        <div className="acts-bar"><span /></div>
      </div>
    </section>
  )
}
