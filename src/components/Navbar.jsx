import { useEffect, useState } from 'react'

const links = [['New in', '#new'], ['Collections', '#collections'], ['Journal', '#journal'], ['About', '#acts'], ['Contact', '#contact']]

const Icon = ({ d }) => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{d}</svg>
)

export default function Navbar({ count, liked, openCart }) {
  const [solid, setSolid] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [menu, setMenu] = useState(false)
  useEffect(() => {
    let last = 0
    const f = () => {
      const y = window.scrollY
      setSolid(y > 30)
      setHidden(y > 500 && y > last + 2)
      if (y < last - 2) setHidden(false)
      last = y
    }
    window.addEventListener('scroll', f, { passive: true })
    return () => window.removeEventListener('scroll', f)
  }, [])
  return (
    <header className={'nav' + (solid ? ' solid' : '') + (hidden && !menu ? ' hide' : '') + (menu ? ' open' : '')}>
      <a href="#top" className="logo">Block<em>&amp;</em>Loom</a>
      <nav className="links">
        {links.map(([t, h], i) => <a key={t} href={h} onClick={() => setMenu(false)} style={{ '--i': i }}><span data-t={t}>{t}</span></a>)}
      </nav>
      <div className="tools">
        <button className="ico" aria-label="Search"><Icon d={<><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></>} /></button>
        <button className="ico" aria-label="Account"><Icon d={<><circle cx="12" cy="8" r="4" /><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6" /></>} /></button>
        <button className="ico" aria-label="Wishlist"><Icon d={<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z" />} />{liked > 0 && <b>{liked}</b>}</button>
        <button className="ico" aria-label="Bag" onClick={openCart}><Icon d={<><path d="M5 8h14l-1 12H6L5 8Z" /><path d="M9 8V6a3 3 0 0 1 6 0v2" /></>} />{count > 0 && <b key={count} className="pop">{count}</b>}</button>
        <a href="#new" className="pill dark sm">Shop now</a>
        <button className="burger" aria-label="Menu" onClick={() => setMenu((m) => !m)}><i /><i /></button>
      </div>
    </header>
  )
}
