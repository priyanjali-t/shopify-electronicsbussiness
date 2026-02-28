import { useMemo, useState } from 'react'
import { PRODUCTS } from '../data/products.js'
import ProductCard from '../components/ProductCard.jsx'

export default function Products(){
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('')
  const [rating, setRating] = useState('')
  const [min, setMin] = useState('')
  const [max, setMax] = useState('')
  const [sort, setSort] = useState('')
  const [page, setPage] = useState(1)
  const pageSize = 12

  const filtered = useMemo(()=>{
    let items = [...PRODUCTS]
    if(search) items = items.filter(p=> p.name.toLowerCase().includes(search.toLowerCase()))
    if(category) items = items.filter(p=> p.categories.includes(category))
    if(rating) items = items.filter(p=> p.rating >= Number(rating))
    if(min) items = items.filter(p=> p.price >= Number(min))
    if(max) items = items.filter(p=> p.price <= Number(max))
    switch(sort){
      case 'price-asc': items.sort((a,b)=>a.price-b.price); break
      case 'price-desc': items.sort((a,b)=>b.price-a.price); break
      case 'rating': items.sort((a,b)=>b.rating-a.rating); break
    }
    return items
  }, [search,category,rating,min,max,sort])

  const totalPages = Math.max(1, Math.ceil(filtered.length/pageSize))
  const shown = filtered.slice((page-1)*pageSize, page*pageSize)

  function apply(){ setPage(1) }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-2 flex-wrap border border-bd rounded-r p-3 bg-surf">
        <div className="flex items-center gap-2 flex-wrap">
          <input className="input" placeholder="Search..." value={search} onChange={e=>setSearch(e.target.value)} />
          <select className="input" value={category} onChange={e=>setCategory(e.target.value)}>
            <option value="">All</option>
            <option value="audio">Audio</option>
            <option value="computers">Computers</option>
            <option value="wearables">Wearables</option>
            <option value="accessories">Accessories</option>
          </select>
          <select className="input" value={rating} onChange={e=>setRating(e.target.value)}>
            <option value="">Any rating</option>
            <option value="4.5">4.5★+</option>
            <option value="4">4★+</option>
            <option value="3.5">3.5★+</option>
          </select>
          <input className="input w-28" placeholder="Min $" value={min} onChange={e=>setMin(e.target.value)} />
          <input className="input w-28" placeholder="Max $" value={max} onChange={e=>setMax(e.target.value)} />
        </div>
        <div className="flex items-center gap-2">
          <select className="input" value={sort} onChange={e=>setSort(e.target.value)}>
            <option value="">Sort</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="rating">Top Rated</option>
          </select>
          <button className="btn" onClick={apply}>Apply</button>
        </div>
      </div>
      <div className="grid-4">
        {shown.map(p=> <ProductCard key={p.id} p={p} />)}
      </div>
      <div className="flex justify-center gap-2 mt-4 flex-wrap">
        {Array.from({length: totalPages}, (_,i)=> i+1).map(n=> (
          <button key={n} className={`chip ${n===page?'!bg-[#0b152a] !text-text':''}`} onClick={()=>setPage(n)}>{n}</button>
        ))}
      </div>
    </div>
  )
}
