/* App core: state, cart, auth, utils */
(function(){
  const KEYS = {
    CART: 'ecom_cart_v1',
    USER: 'ecom_user_v1',
    ORDERS: 'ecom_orders_v1',
    WISHLIST: 'ecom_wishlist_v1'
  };

  function read(key, fallback){
    try { return JSON.parse(localStorage.getItem(key)) ?? fallback }
    catch(e){ return fallback }
  }
  function write(key, value){
    localStorage.setItem(key, JSON.stringify(value));
  }

  const currency = new Intl.NumberFormat(undefined,{ style:'currency', currency:'USD' });
  function formatCurrency(n){ return currency.format(n) }

  /* Cart */
  function getCart(){ return read(KEYS.CART, []); }
  function setCart(items){ write(KEYS.CART, items); syncCartBadge(); }
  function addToCart(item){
    const cart = getCart();
    const existing = cart.find(i => i.id === item.id && i.variant?.color === item.variant?.color && i.variant?.option === item.variant?.option);
    if(existing) existing.qty += item.qty || 1;
    else cart.push({...item, qty: item.qty || 1});
    setCart(cart);
  }
  function updateQty(id, variant, qty){
    const cart = getCart().map(i=>{
      if(i.id===id && i.variant?.color===variant?.color && i.variant?.option===variant?.option){ i.qty = Math.max(1, qty) }
      return i;
    });
    setCart(cart);
  }
  function removeFromCart(id, variant){
    const cart = getCart().filter(i => !(i.id===id && i.variant?.color===variant?.color && i.variant?.option===variant?.option));
    setCart(cart);
  }
  function clearCart(){ setCart([]) }
  function cartTotals(){
    const cart = getCart();
    const subtotal = cart.reduce((s,i)=> s + i.price * i.qty, 0);
    const shipping = subtotal > 200 ? 0 : (cart.length ? 8 : 0);
    const tax = subtotal * 0.08;
    return { subtotal, shipping, tax, total: subtotal + shipping + tax };
  }

  /* Wishlist */
  function getWishlist(){ return read(KEYS.WISHLIST, []) }
  function toggleWishlist(id){
    let wl = getWishlist();
    if(wl.includes(id)) wl = wl.filter(x=>x!==id); else wl.push(id);
    write(KEYS.WISHLIST, wl);
    return wl.includes(id);
  }

  /* Auth (mock) */
  function getUser(){ return read(KEYS.USER, null) }
  function setUser(u){ write(KEYS.USER, u) }
  function logout(){ setUser(null); location.href = 'index.html' }
  function signup({name,email,password}){
    const user = { id: cryptoRandom(), name, email, createdAt: Date.now() };
    setUser(user);
    return user;
  }
  function login({email}){
    const user = { id: cryptoRandom(), name: email.split('@')[0], email, createdAt: Date.now() };
    setUser(user);
    return user;
  }

  /* Orders */
  function getOrders(){ return read(KEYS.ORDERS, []) }
  function addOrder(order){
    const orders = getOrders();
    orders.unshift(order);
    write(KEYS.ORDERS, orders);
  }

  /* Helpers */
  function qs(sel,root=document){ return root.querySelector(sel) }
  function qsa(sel,root=document){ return [...root.querySelectorAll(sel)] }
  function on(el, ev, cb){ el.addEventListener(ev, cb) }
  function cryptoRandom(){ try{ return crypto.randomUUID() } catch{ return 'id-'+Math.random().toString(36).slice(2) } }

  /* UI wiring */
  function syncCartBadge(){
    const count = getCart().reduce((s,i)=>s+i.qty,0);
    qsa('[data-cart-count]').forEach(el=> el.textContent = count);
  }
  function syncAuthUI(){
    const user = getUser();
    qsa('[data-auth-name]').forEach(el => el.textContent = user ? user.name : 'Account');
    qsa('[data-if-auth]').forEach(el => el.classList.toggle('hide', !user));
    qsa('[data-if-guest]').forEach(el => el.classList.toggle('hide', !!user));
  }

  function initHeader(){
    const toggle = qs('[data-mobile-toggle]');
    const drawer = qs('[data-mobile-menu]');
    const closeBtn = qs('[data-mobile-close]');
    const overlay = qs('[data-mobile-overlay]');
    function openMenu(){
      if(!drawer) return;
      drawer.classList.add('open');
      if(overlay) overlay.classList.add('open');
      if(toggle) toggle.setAttribute('aria-expanded','true');
      if(drawer) drawer.setAttribute('aria-hidden','false');
    }
    function closeMenu(){
      if(!drawer) return;
      drawer.classList.remove('open');
      if(overlay) overlay.classList.remove('open');
      if(toggle) toggle.setAttribute('aria-expanded','false');
      if(drawer) drawer.setAttribute('aria-hidden','true');
    }
    if(toggle && drawer){
      on(toggle,'click', ()=> {
        if(drawer.classList.contains('open')) closeMenu(); else openMenu();
      });
    }
    if(closeBtn){ on(closeBtn,'click', closeMenu) }
    if(overlay){ on(overlay,'click', closeMenu) }
    on(document,'keydown',(e)=> { if(e.key==='Escape') closeMenu() });
    on(window,'resize', ()=> { if(innerWidth>860) closeMenu() });
    const header = qs('.site-header');
    function onScroll(){ if(header){ if(scrollY>12) header.classList.add('shrink'); else header.classList.remove('shrink') } }
    onScroll();
    addEventListener('scroll', onScroll, { passive:true });
    syncCartBadge();
    syncAuthUI();
  }

  /* Expose API */
  window.App = {
    formatCurrency,
    getCart, setCart, addToCart, updateQty, removeFromCart, clearCart, cartTotals,
    getWishlist, toggleWishlist,
    getUser, setUser, logout, signup, login,
    getOrders, addOrder,
    qs, qsa, on, cryptoRandom,
    initHeader
  };
})();
