import { useParams } from 'react-router-dom'
import { findProductById } from '../data/products.js'
import { useCart } from '../context/CartContext.jsx'
import { useState } from 'react'

export default function Product(){
  const { id } = useParams()
  const p = findProductById(id)
  const { add } = useCart()
  const [opt, setOpt] = useState(p?.options?.[0] || 'Standard')
  const [qty, setQty] = useState(1)
  if(!p) return <p>Not found.</p>
  return (
    <div className="grid md:grid-cols-2 gap-6">
      <div className="hero-visual">
        <img src={p.img} alt={p.name} className="w-full h-full object-cover" />
        <div className="floating" aria-hidden="true"></div>
      </div>
      <div className="space-y-4">
        <h1 className="font-extrabold" style={{fontSize:'clamp(28px,4.2vw,56px)'}}>{p.name}</h1>
        <div className="text-muted">{p.rating}★ ({p.reviews} reviews)</div>
        <div className="text-3xl font-extrabold">${p.price.toFixed(2)}</div>
        <div className="grid gap-2">
          <label className="text-sm text-muted">Option</label>
          <select className="input max-w-xs" value={opt} onChange={e=>setOpt(e.target.value)}>
            {p.options?.map(o=> <option key={o} value={o}>{o}</option>)}
          </select>
        </div>
        <div className="flex items-center gap-2">
          <input type="number" min="1" value={qty} onChange={e=>setQty(Number(e.target.value)||1)} className="input w-24" />
          <button className="btn" onClick={()=> add({ id:p.id, name:p.name, price:p.price, img:p.img, variant:opt, qty })}>Add to Cart</button>
        </div>
        <p className="text-muted">Premium quality and performance for everyday use.</p>
      </div>
    </div>
  )
}
