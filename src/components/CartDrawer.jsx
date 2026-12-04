import { money } from '../data/data.js'

export default function CartDrawer({ open, items, onClose, onRemove }) {
  const total = items.reduce((s, i) => s + i.price, 0)
  return (
    <>
      <div className={'shade' + (open ? ' on' : '')} onClick={onClose} />
      <aside className={'drawer' + (open ? ' open' : '')} aria-hidden={!open}>
        <div className="dhead"><h3>Your bag <small>({items.length})</small></h3><button className="x" onClick={onClose} aria-label="Close">×</button></div>
        <div className="dlist">
          {items.length === 0 ? <p className="meta empty">Your bag is empty. Pick a size on any set to add it.</p> : items.map((i, k) => (
            <div className="cline" key={i.key} style={{ '--d': `${k * 0.05}s` }}>
              <img src={i.img} alt="" />
              <div><strong>{i.name}</strong><p className="meta">Size {i.size} · {money(i.price)}</p></div>
              <button className="ghost" onClick={() => onRemove(i.key)}>Remove</button>
            </div>
          ))}
        </div>
        {items.length > 0 && (
          <div className="total">
            <div><span>Subtotal</span><strong>{money(total)}</strong></div>
            <p className="meta">Free delivery across Pakistan on orders over Rs 5,000.</p>
            <button className="pill dark wide" onClick={() => alert('Order placed. We will call you to confirm.')}>Checkout</button>
          </div>
        )}
      </aside>
    </>
  )
}
