import './lib/lenis.js'
import { useCallback, useEffect, useState } from 'react'
import Intro from './components/Intro.jsx'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import Marquee from './components/Marquee.jsx'
import Categories from './components/Categories.jsx'
import Acts from './components/Acts.jsx'
import ProductRail from './components/ProductRail.jsx'
import Spotlight from './components/Spotlight.jsx'
import Journal from './components/Journal.jsx'
import Footer from './components/Footer.jsx'
import SizeModal from './components/SizeModal.jsx'
import CartDrawer from './components/CartDrawer.jsx'
import Viewer3D from './components/Viewer3D.jsx'
import useReveal from './hooks/useReveal.js'
import { lenis } from './lib/lenis.js'

export default function App() {
  const [cart, setCart] = useState([])
  const [liked, setLiked] = useState([])
  const [pick, setPick] = useState(null)
  const [view, setView] = useState(null)
  const [cartOpen, setCartOpen] = useState(false)
  useReveal()

  useEffect(() => {
    const root = document.documentElement
    const f = () => root.style.setProperty('--p', window.scrollY / Math.max(1, root.scrollHeight - window.innerHeight))
    f()
    window.addEventListener('scroll', f, { passive: true })
    return () => window.removeEventListener('scroll', f)
  }, [])

  const locked = !!(pick || view || cartOpen)
  useEffect(() => { locked ? lenis.stop() : lenis.start() }, [locked])

  const choose = useCallback((x) => { setView(null); setPick(x) }, [])
  const closeView = useCallback(() => setView(null), [])
  const add = (product, size) => { setCart((c) => [...c, { ...product, size, key: Date.now() + Math.random() }]); setPick(null); setCartOpen(true) }
  const toggleLike = (id) => setLiked((l) => (l.includes(id) ? l.filter((x) => x !== id) : [...l, id]))

  return (
    <>
      <Intro />
      <div className="progress" />
      <Navbar count={cart.length} liked={liked.length} openCart={() => setCartOpen(true)} />
      <main>
        <Hero onChoose={choose} />
        <Marquee />
        <Categories />
        <Acts onChoose={choose} />
        <ProductRail onChoose={choose} liked={liked} toggleLike={toggleLike} />
        <Spotlight onChoose={choose} onView={setView} />
        <Journal />
      </main>
      <Footer />
      {pick && <SizeModal product={pick} onClose={() => setPick(null)} onAdd={add} />}
      {view && <Viewer3D product={view} onClose={closeView} onChoose={choose} />}
      <CartDrawer open={cartOpen} items={cart} onClose={() => setCartOpen(false)} onRemove={(k) => setCart((c) => c.filter((i) => i.key !== k))} />
    </>
  )
}
