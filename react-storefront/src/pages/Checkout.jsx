import { useState } from 'react'
import { useCart } from '../context/CartContext.jsx'

export default function Checkout(){
  const { items, totals, clear } = useCart()
  const [errs, setErrs] = useState({})
  const [form, setForm] = useState({ name:'', email:'', address:'', city:'', state:'', zip:'', country:'' })
  const onChange = e=> setForm(f=> ({...f, [e.target.name]: e.target.value}))
  function submit(e){
    e.preventDefault()
    const eobj = {}
    if(!form.name) eobj.name='Required'
    if(!/^[^@]+@[^@]+\.[^@]+$/.test(form.email)) eobj.email='Invalid email'
    ;['address','city','state','zip','country'].forEach(k=> { if(!form[k]) eobj[k]='Required' })
    setErrs(eobj)
    if(Object.keys(eobj).length) return
    clear()
    alert('Order placed successfully')
  }
  return (
    <div className="grid md:grid-cols-2 gap-6">
      <form onSubmit={submit} className="space-y-3 border border-bd rounded-r p-3 bg-surf">
        <h1 className="text-xl font-semibold">Checkout</h1>
        <div className="grid md:grid-cols-2 gap-2">
          <div><label className="text-sm text-muted">Full Name</label><input className="input w-full" name="name" value={form.name} onChange={onChange} /><div className="text-red-300 text-sm">{errs.name||''}</div></div>
          <div><label className="text-sm text-muted">Email</label><input className="input w-full" name="email" value={form.email} onChange={onChange} /><div className="text-red-300 text-sm">{errs.email||''}</div></div>
        </div>
        <div><label className="text-sm text-muted">Address</label><input className="input w-full" name="address" value={form.address} onChange={onChange} /><div className="text-red-300 text-sm">{errs.address||''}</div></div>
        <div className="grid md:grid-cols-3 gap-2">
          <div><label className="text-sm text-muted">City</label><input className="input w-full" name="city" value={form.city} onChange={onChange} /><div className="text-red-300 text-sm">{errs.city||''}</div></div>
          <div><label className="text-sm text-muted">State</label><input className="input w-full" name="state" value={form.state} onChange={onChange} /><div className="text-red-300 text-sm">{errs.state||''}</div></div>
          <div><label className="text-sm text-muted">ZIP</label><input className="input w-full" name="zip" value={form.zip} onChange={onChange} /><div className="text-red-300 text-sm">{errs.zip||''}</div></div>
        </div>
        <div><label className="text-sm text-muted">Country</label><input className="input w-full" name="country" value={form.country} onChange={onChange} /><div className="text-red-300 text-sm">{errs.country||''}</div></div>
        <button className="btn">Place Order</button>
      </form>
      <div className="space-y-3">
        <div className="border border-bd rounded-r p-3 bg-surf">
          <h2 className="text-xl font-semibold mb-2">Order Summary</h2>
          <div className="grid gap-2">
            {items.map(i=>(
              <div className="flex justify-between" key={i.id+i.variant}>
                <div className="flex items-center gap-2">
                  <img src={i.img} alt={i.name} className="w-12 h-12 object-cover rounded border border-bd" />
                  <div><strong className="text-sm">{i.name}</strong><div className="text-muted text-xs">{i.variant} × {i.qty}</div></div>
                </div>
                <div>${(i.price*i.qty).toFixed(2)}</div>
              </div>
            ))}
          </div>
          <div className="flex justify-between mt-2"><span>Subtotal</span><strong>${totals.subtotal.toFixed(2)}</strong></div>
          <div className="flex justify-between"><span>Shipping</span><strong>${totals.shipping.toFixed(2)}</strong></div>
          <div className="flex justify-between"><span>Tax</span><strong>${totals.tax.toFixed(2)}</strong></div>
          <div className="flex justify-between"><span>Total</span><strong>${totals.total.toFixed(2)}</strong></div>
        </div>
      </div>
    </div>
  )
}
