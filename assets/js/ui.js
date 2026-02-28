/* UI helpers & components */
(function(){
  const { formatCurrency, addToCart, toggleWishlist, getWishlist, qs, qsa, on } = window.App;
  const { PRODUCTS } = window.Catalog;

  function stars(rating){
    const full = Math.floor(rating);
    const half = rating - full >= .5;
    const empty = 5 - full - (half?1:0);
    return '★'.repeat(full) + (half?'☆':'') + '☆'.repeat(empty);
  }

  function productCard(p){
    const wished = getWishlist().includes(p.id);
    return `
      <article class="card animate-in" data-id="${p.id}">
        <div class="card-media">
          <a href="product.html?id=${encodeURIComponent(p.id)}" aria-label="${p.name}">
            <img src="${p.images[0]}" alt="${p.name} image" loading="lazy">
          </a>
          <span class="badge chip">${p.tags[0] ?? 'New'}</span>
          <button class="btn-outline" data-wishlist aria-pressed="${wished}" title="Wishlist" style="position:absolute;top:.75rem;right:.75rem">
            <span aria-hidden="true">♡</span>
          </button>
        </div>
        <div class="card-content stack-sm">
          <a href="product.html?id=${encodeURIComponent(p.id)}" style="text-decoration:none;color:inherit">
            <h3>${p.name}</h3>
            <div class="muted">${stars(p.rating)} <span class="rating">(${p.reviews})</span></div>
            <div class="flex between mt-2">
              <div class="price">${formatCurrency(p.price)}</div>
            </div>
          </a>
          <div class="flex">
            <button class="btn" data-quick-add>Add to Cart</button>
            <button class="btn btn-outline" data-quick-view>Quick View</button>
          </div>
        </div>
      </article>
    `;
  }

  function mountProductGrid(root, items){
    root.innerHTML = items.map(productCard).join('');
    qsa('[data-quick-add]', root).forEach(btn=>{
      on(btn,'click', (e)=>{
        const card = e.currentTarget.closest('[data-id]');
        const id = card?.getAttribute('data-id');
        const p = PRODUCTS.find(x=>x.id===id);
        if(!p) return;
        addToCart({ id:p.id, name:p.name, price:p.price, img:p.images[0], variant:{ color:p.colors?.[0] ?? 'Default', option:p.options?.[0] ?? 'Standard' }, qty:1 });
        e.currentTarget.textContent = 'Added ✔';
        setTimeout(()=> e.currentTarget.textContent = 'Add to Cart', 1200);
      });
    });
    qsa('[data-quick-view]', root).forEach(btn=>{
      on(btn,'click', (e)=>{
        const card = e.currentTarget.closest('[data-id]');
        const id = card?.getAttribute('data-id');
        const p = PRODUCTS.find(x=>x.id===id);
        if(p) openProductModal(p);
      });
    });
    qsa('[data-wishlist]', root).forEach(btn=>{
      on(btn,'click', (e)=>{
        const card = e.currentTarget.closest('[data-id]');
        const id = card?.getAttribute('data-id');
        const active = toggleWishlist(id);
        e.currentTarget.setAttribute('aria-pressed', String(active));
        e.currentTarget.innerHTML = active ? '❤' : '♡';
      });
    });
  }

  /* Modal component */
  let backdrop;
  function ensureBackdrop(){
    if(!backdrop){
      backdrop = document.createElement('div');
      backdrop.className = 'modal-backdrop';
      backdrop.innerHTML = `
        <div class="modal" role="dialog" aria-modal="true" aria-labelledby="modalTitle">
          <div class="modal-header flex between">
            <strong id="modalTitle">Preview</strong>
            <button class="modal-close" aria-label="Close">✕</button>
          </div>
          <div class="modal-body"></div>
        </div>`;
      document.body.appendChild(backdrop);
      backdrop.addEventListener('click', (e)=> { if(e.target===backdrop) closeModal() });
      backdrop.querySelector('.modal-close').addEventListener('click', closeModal);
    }
    return backdrop;
  }
  function openModal(html, title='Preview'){
    const bd = ensureBackdrop();
    bd.querySelector('#modalTitle').textContent = title;
    bd.querySelector('.modal-body').innerHTML = html;
    bd.classList.add('open');
    setTimeout(()=> bd.querySelector('.modal-close')?.focus(), 0);
  }
  function closeModal(){ if(backdrop) backdrop.classList.remove('open') }

  function openProductModal(p){
    const html = `
      <div class="grid grid-2">
        <div class="surface" style="border-radius:var(--radius); overflow:hidden">
          <img src="${p.images[0]}" alt="${p.name}" style="width:100%;aspect-ratio:1/1;object-fit:cover">
        </div>
        <div class="stack">
          <h3>${p.name}</h3>
          <div class="muted">${p.rating}★ (${p.reviews})</div>
          <div class="price">${formatCurrency(p.price)}</div>
          <p class="muted">${p.description}</p>
          <div class="flex">
            <button class="btn" data-add> Add to Cart</button>
            <a class="btn btn-outline" href="product.html?id=${encodeURIComponent(p.id)}">View Details</a>
          </div>
        </div>
      </div>
    `;
    openModal(html, 'Quick View');
    ensureBackdrop().querySelector('[data-add]')?.addEventListener('click', ()=>{
      addToCart({ id:p.id, name:p.name, price:p.price, img:p.images[0], variant:{ color:p.colors?.[0] ?? 'Default', option:p.options?.[0] ?? 'Standard' }, qty:1 });
      closeModal();
    });
  }

  /* Carousel */
  function initCarousel(root){
    const track = root.querySelector('.carousel-track');
    const slides = [...root.querySelectorAll('.slide')];
    const prev = root.querySelector('[data-prev]');
    const next = root.querySelector('[data-next]');
    const dots = root.querySelector('.dots');
    let index = 0;
    function go(i){
      index = (i+slides.length) % slides.length;
      track.style.transform = `translateX(-${index*100}%)`;
      dots.querySelectorAll('button').forEach((d,di)=> d.classList.toggle('active', di===index));
    }
    dots.innerHTML = slides.map((_,i)=> `<button aria-label="Go to slide ${i+1}" ${i===0?'class="active"':''}></button>`).join('');
    dots.querySelectorAll('button').forEach((b,i)=> on(b,'click', ()=>go(i)));
    on(prev,'click', ()=>go(index-1));
    on(next,'click', ()=>go(index+1));
    let t = setInterval(()=>go(index+1), 5000);
    on(root,'mouseenter', ()=> clearInterval(t));
    on(root,'mouseleave', ()=> t = setInterval(()=>go(index+1), 5000));
    go(0);
  }

  /* Listing helpers */
  function parseQuery(){ return Object.fromEntries(new URLSearchParams(location.search)) }
  function filterProducts(data, q){
    let items = [...data];
    if(q.search){
      const s = q.search.toLowerCase();
      items = items.filter(p=> p.name.toLowerCase().includes(s) || p.description.toLowerCase().includes(s));
    }
    if(q.category){
      const c = q.category.toLowerCase();
      items = items.filter(p=> p.categories.some(x=>x.toLowerCase().includes(c)));
    }
    if(q.min){ items = items.filter(p=> p.price >= Number(q.min)) }
    if(q.max){ items = items.filter(p=> p.price <= Number(q.max)) }
    if(q.rating){ items = items.filter(p=> p.rating >= Number(q.rating)) }
    return items;
  }
  function sortProducts(items, sort){
    const arr = [...items];
    switch(sort){
      case 'price-asc': return arr.sort((a,b)=>a.price-b.price);
      case 'price-desc': return arr.sort((a,b)=>b.price-a.price);
      case 'rating': return arr.sort((a,b)=>b.rating-a.rating);
      default: return arr;
    }
  }
  function paginate(items, page=1, size=12){
    const total = Math.ceil(items.length/size) || 1;
    const i = Math.min(Math.max(1, Number(page)), total);
    const start = (i-1)*size;
    return { page:i, total, items: items.slice(start, start+size) };
  }
  function renderPagination(root, page, total, makeUrl){
    if(total<=1){ root.innerHTML = ''; return }
    let html = '<div class="flex center wrap">';
    for(let i=1;i<=total;i++){
      html += `<a class="pill ${i===page?'chip':''}" href="${makeUrl(i)}">${i}</a>`;
    }
    html += '</div>';
    root.innerHTML = html;
  }

  window.UI = {
    productCard, mountProductGrid, initCarousel,
    parseQuery, filterProducts, sortProducts, paginate, renderPagination,
    openModal, closeModal
  };
})();
