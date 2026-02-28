import { createContext, useContext, useMemo, useState, useEffect } from 'react'

const CartCtx = createContext(null)
const KEY = 'rf_cart_v1'

export function CartProvider({ children }){
  const [items, setItems] = useState(()=> {
    try{ return JSON.parse(localStorage.getItem(KEY)) ?? [] } catch{ return [] }
  })
  useEffect(()=> { localStorage.setItem(KEY, JSON.stringify(items)) }, [items])

  const add = (item)=>{
    setItems(prev=>{
      const idx = prev.findIndex(i => i.id===item.id && i.variant===item.variant)
      if(idx>-1){
        const cp = [...prev]; cp[idx] = {...cp[idx], qty: cp[idx].qty + (item.qty||1)}; return cp
      }
      return [...prev, {...item, qty:item.qty||1}]
    })
  }
  const update = (id, variant, qty)=>{
    setItems(prev=> prev.map(i=> i.id===id && i.variant===variant ? {...i, qty: Math.max(1,qty)} : i))
  }
  const remove = (id, variant)=>{
    setItems(prev=> prev.filter(i=> !(i.id===id && i.variant===variant)))
  }
  const clear = ()=> setItems([])
  const totals = useMemo(()=>{
    const subtotal = items.reduce((s,i)=> s + i.price*i.qty, 0)
    const shipping = subtotal>200?0:(items.length?8:0)
    const tax = subtotal*0.08
    return { subtotal, shipping, tax, total: subtotal+shipping+tax }
  }, [items])
  const count = items.reduce((s,i)=> s+i.qty, 0)
  const value = { items, add, update, remove, clear, totals, count }
  return <CartCtx.Provider value={value}>{children}</CartCtx.Provider>
}
export const useCart = ()=> useContext(CartCtx)
