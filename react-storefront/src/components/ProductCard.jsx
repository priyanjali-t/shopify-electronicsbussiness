import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'

export default function ProductCard({ p }){
  const { add } = useCart()
  return (
    <article className="card">
      <Link to={`/product/${p.id}`} className="block aspect-square bg-[#0b152a]">
        <img src={p.img} alt={p.name} loading="lazy" className="w-full h-full object-cover" />
      </Link>
      <div className="p-3">
        <Link to={`/product/${p.id}`} className="text-text font-semibold block">{p.name}</Link>
        <div className="text-muted text-sm">{'★'.repeat(Math.floor(p.rating))}<span className="ml-1">({p.reviews})</span></div>
        <div className="flex items-center justify-between mt-2">
          <div className="font-extrabold">${p.price.toFixed(2)}</div>
          <button className="btn" onClick={()=> add({ id:p.id, name:p.name, price:p.price, img:p.img, variant: p.options?.[0]||'Standard', qty:1 })}>Add</button>
        </div>
      </div>
    </article>
  )
}
