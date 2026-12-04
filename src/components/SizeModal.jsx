import { useState } from 'react'
import { money } from '../data/data.js'

export default function SizeModal({ product, onClose, onAdd }) {
  const [size, setSize] = useState('')
  return (
    <div className="overlay" onClick={onClose}>
      <div className="modal" role="dialog" aria-modal="true" onClick={(e) => e.stopPropagation()}>
        <div className="mimg"><img src={product.img} alt={product.name} /></div>
        <div className="mbody">
          <button className="x" onClick={onClose} aria-label="Close">×</button>
          <p className="kicker">{product.type} · {product.fabric}</p>
          <h3>{product.name}</h3>
          <p className="mprice">{money(product.price)} <s>{money(product.was)}</s></p>
          <p className="meta">{product.note}</p>
          <p className="lbl">Select your size</p>
          <div className="sizes">{product.sizes.map((s) => <button key={s} className={s === size ? 'on' : ''} onClick={() => setSize(s)}>{s}</button>)}</div>
          <button className="pill dark wide" disabled={!size} onClick={() => onAdd(product, size)}>{size ? `Add to bag — ${money(product.price)}` : 'Pick a size first'}</button>
        </div>
      </div>
    </div>
  )
}
