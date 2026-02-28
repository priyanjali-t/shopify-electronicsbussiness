import { useCart } from '../context/CartContext.jsx'
import { Link } from 'react-router-dom'

export default function Cart(){
  const { items, update, remove, totals } = useCart()
  return (
    <div className="grid md:grid-cols-2 gap-6">
      <div className="border border-bd rounded-r p-3 bg-surf">
        <table className="w-full">
          <thead>
            <tr className="text-muted"><th className="text-left py-2">Item</th><th>Price</th><th>Qty</th><th>Subtotal</th><th></th></tr>
          </thead>
          <tbody>
            {items.map(i=>(
              <tr key={i.id+i.variant} className="border-b border-bd last:border-b-0">
                <td className="py-2">
                  <div className="flex items-center gap-2">
                    <img src={i.img} alt={i.name} className="w-16 h-16 object-cover rounded border border-bd" />
                    <div><strong>{i.name}</strong><div className="text-muted text-sm">{i.variant}</div></div>
                  </div>
                </td>
                <td>${i.price.toFixed(2)}</td>
                <td><input className="input w-20" type="number" min="1" value={i.qty} onChange={e=>update(i.id,i.variant, Number(e.target.value)||1)} /></td>
                <td>${(i.price*i.qty).toFixed(2)}</td>
                <td><button className="btn-outline" onClick={()=>remove(i.id,i.variant)} aria-label="Remove">×</button></td>
              </tr>
            ))}
          </tbody>
        </table>
        {!items.length && <div className="text-muted mt-3">Your cart is empty.</div>}
      </div>
      <div className="space-y-3">
        <div className="border border-bd rounded-r p-3 bg-surf">
          <h2 className="text-xl font-semibold mb-2">Summary</h2>
          <div className="flex justify-between"><span>Subtotal</span><strong>${totals.subtotal.toFixed(2)}</strong></div>
          <div className="flex justify-between"><span>Shipping</span><strong>${totals.shipping.toFixed(2)}</strong></div>
          <div className="flex justify-between"><span>Tax</span><strong>${totals.tax.toFixed(2)}</strong></div>
          <div className="flex justify-between"><span>Total</span><strong>${totals.total.toFixed(2)}</strong></div>
          <Link className="btn mt-3 inline-flex" to="/checkout">Checkout</Link>
        </div>
      </div>
    </div>
  )
}
