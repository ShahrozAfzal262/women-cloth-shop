import { useState } from 'react'

export default function Footer() {
  const [done, setDone] = useState(false)
  return (
    <footer id="contact" className="foot">
      <div className="foot-top reveal">
        <h2>Join the <em>loom</em> list</h2>
        <p>New drops, restocks and studio stories. One email a month, no more.</p>
        <form onSubmit={(e) => { e.preventDefault(); setDone(true) }}>
          <input type="email" required placeholder="Your email address" aria-label="Email" />
          <button className="pill light">{done ? 'Subscribed ✓' : 'Subscribe'}</button>
        </form>
      </div>
      <div className="foot-cols">
        <div><a href="#top" className="logo">Block<em>&amp;</em>Loom</a><p>Hand block and loom clothing, made in small batches in Faisalabad.</p></div>
        <div><h4>Shop</h4><a href="#new">New in</a><a href="#collections">2 Pc sets</a><a href="#collections">3 Pc sets</a><a href="#collections">Formals</a></div>
        <div><h4>Help</h4><a href="#contact">Size guide</a><a href="#contact">Shipping</a><a href="#contact">Returns and swaps</a><a href="#contact">Track order</a></div>
        <div><h4>Visit</h4><p>Main Boulevard, Faisalabad<br />Mon – Sat, 11am – 9pm<br />WhatsApp: 0300 0000000</p></div>
      </div>
      <div className="foot-big" aria-hidden="true">Block &amp; Loom</div>
      <div className="foot-base"><span>© 2026 Block &amp; Loom</span><span>Instagram · Facebook · TikTok</span></div>
    </footer>
  )
}
