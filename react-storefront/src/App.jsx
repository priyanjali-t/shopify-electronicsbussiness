import { Routes, Route, NavLink } from 'react-router-dom'
import { CartProvider } from './context/CartContext.jsx'
import { AuthProvider } from './context/AuthContext.jsx'
import Home from './pages/Home.jsx'
import Products from './pages/Products.jsx'
import Product from './pages/Product.jsx'
import Cart from './pages/Cart.jsx'
import Checkout from './pages/Checkout.jsx'
import Login from './pages/Login.jsx'
import Signup from './pages/Signup.jsx'

function Navbar(){
  return (
    <header className="sticky-header">
      <div className="container flex items-center justify-between py-3">
        <NavLink to="/" className="flex items-center gap-2 font-extrabold text-pri">⚡ Volt</NavLink>
        <nav className="hidden md:flex items-center gap-2">
          <NavLink to="/products" className="px-3 py-2 rounded-lg hover:bg-[#0b152a]">Products</NavLink>
          <NavLink to="/cart" className="px-3 py-2 rounded-lg hover:bg-[#0b152a]">Cart</NavLink>
          <NavLink to="/login" className="px-3 py-2 rounded-lg hover:bg-[#0b152a]">Account</NavLink>
        </nav>
        <button className="md:hidden btn-outline" onClick={()=> document.getElementById('mobileMenu').classList.toggle('hidden')} aria-label="Open menu">☰</button>
      </div>
      <div id="mobileMenu" className="container md:hidden hidden pb-2">
        <div className="grid gap-1">
          <NavLink to="/products" className="px-3 py-2 rounded-lg hover:bg-[#0b152a]">Products</NavLink>
          <NavLink to="/cart" className="px-3 py-2 rounded-lg hover:bg-[#0b152a]">Cart</NavLink>
          <NavLink to="/login" className="px-3 py-2 rounded-lg hover:bg-[#0b152a]">Account</NavLink>
        </div>
      </div>
    </header>
  )
}

function Footer(){
  return (
    <footer className="mt-8 border-t border-bd py-6 bg-[#0b152a]">
      <div className="container grid md:grid-cols-2 lg:grid-cols-4 gap-4 text-muted">
        <div>
          <div className="flex items-center gap-2 font-bold text-text">⚡ Volt</div>
          <p className="mt-2">Modern electronics for work and play.</p>
        </div>
        <div>
          <h4 className="text-text font-semibold mb-2">Shop</h4>
          <NavLink to="/products?category=audio" className="block py-1">Audio</NavLink>
          <NavLink to="/products?category=computers" className="block py-1">Computers</NavLink>
          <NavLink to="/products?category=wearables" className="block py-1">Wearables</NavLink>
        </div>
        <div>
          <h4 className="text-text font-semibold mb-2">Support</h4>
          <a className="block py-1" href="#">FAQ</a>
          <a className="block py-1" href="#">Contact</a>
          <a className="block py-1" href="#">Privacy</a>
        </div>
        <div>
          <h4 className="text-text font-semibold mb-2">Newsletter</h4>
          <div className="flex gap-2 mt-2">
            <input className="input flex-1" placeholder="Your email" />
            <button className="btn">Subscribe</button>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default function App(){
  return (
    <AuthProvider>
      <CartProvider>
        <Navbar />
        <main className="container py-6">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/products" element={<Products />} />
            <Route path="/product/:id" element={<Product />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
          </Routes>
        </main>
        <Footer />
      </CartProvider>
    </AuthProvider>
  )
}
