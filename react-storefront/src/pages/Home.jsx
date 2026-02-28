import { PRODUCTS } from '../data/products.js'
import ProductCard from '../components/ProductCard.jsx'
import { Link } from 'react-router-dom'

export default function Home(){
  const featured = PRODUCTS.slice(0,8)
  return (
    <div className="space-y-8">
      <section className="grid md:grid-cols-2 gap-6 items-center">
        <div className="space-y-4">
          <div className="text-acc tracking-[.2em] text-sm font-semibold">NEW SEASON • ELECTRONICS</div>
          <h1 className="font-extrabold" style={{fontSize:'clamp(28px,4.2vw,56px)'}}>Elevate your setup with premium gear</h1>
          <p className="text-muted">Discover headphones, laptops, wearables, audio, and more — curated for performance and design.</p>
          <div className="flex gap-2">
            <Link className="btn" to="/products">Shop All</Link>
            <Link className="btn-outline" to="/products?category=audio">Explore Audio</Link>
          </div>
        </div>
        <div className="hero-visual">
          <img src="/assets/img/hero1.jpg" alt="Premium electronics collage" className="w-full h-full object-cover opacity-80" />
          <div className="floating" aria-hidden="true"></div>
        </div>
      </section>

      <section>
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-2xl font-semibold">Featured Products</h2>
          <Link className="btn-outline" to="/products">Browse All</Link>
        </div>
        <div className="grid-4">
          {featured.map(p=> <ProductCard key={p.id} p={p} />)}
        </div>
      </section>
    </div>
  )
}
