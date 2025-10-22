const $ = (q, ctx=document) => ctx.querySelector(q);
const $$ = (q, ctx=document) => Array.from(ctx.querySelectorAll(q));

const state = {
  products: [],
  filtered: [],
  cart: JSON.parse(localStorage.getItem("cart") || "[]"),
  chip: "all"
};

function formatINR(n){ return `₹${Number(n).toLocaleString("en-IN")}`; }

function renderChips(){
  const tags = new Set(["all"]);
  state.products.forEach(p => (p.tags||[]).forEach(t => tags.add(t)));
  $("#chips").innerHTML = [...tags].map(t => `<button data-tag="${t}" class="${t===state.chip?'active':''}">${t}</button>`).join("");
  $$("#chips button").forEach(btn => btn.addEventListener("click", () => {
    state.chip = btn.dataset.tag;
    $$("#chips button").forEach(b => b.classList.toggle("active", b===btn));
    filterProducts();
    renderProducts();
  }));
}

function filterProducts(){
  state.filtered = state.chip==="all" ? state.products : state.products.filter(p => p.tags?.includes(state.chip));
}

function renderProducts(){
  const q = $("#searchInput").value.trim().toLowerCase();
  const list = state.filtered.filter(p => p.title.toLowerCase().includes(q) || p.description.toLowerCase().includes(q));
  $("#products").innerHTML = list.map(p => `
    <article class="card">
      <div class="thumb"><img src="${p.image}" alt="${p.title}" loading="lazy"></div>
      <div class="card-body">
        <h3>${p.title}</h3>
        <p>${p.description}</p>
        <div class="price-row">
          <span class="price">${formatINR(p.price)}</span>
          <span aria-label="rating">⭐ ${p.rating}</span>
        </div>
        <button class="add" data-id="${p._id}">Add to cart</button>
      </div>
    </article>
  `).join("");
  $$("#products .add").forEach(btn => btn.addEventListener("click", () => addToCart(btn.dataset.id)));
}

function saveCart(){ localStorage.setItem("cart", JSON.stringify(state.cart)); renderCart(); }

function addToCart(id){
  const product = state.products.find(p => p._id === id);
  const existing = state.cart.find(i => i.productId === id);
  if (existing) existing.qty += 1;
  else state.cart.push({ productId: id, title: product.title, price: product.price, image: product.image, qty: 1 });
  saveCart();
  openCart(true);
}

function removeFromCart(id){
  state.cart = state.cart.filter(i => i.productId !== id);
  saveCart();
}

function changeQty(id, delta){
  const item = state.cart.find(i => i.productId === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) removeFromCart(id);
  saveCart();
}

function renderCart(){
  $("#cartCount").textContent = state.cart.reduce((a,b)=>a+b.qty,0);
  $("#cartItems").innerHTML = state.cart.map(i => `
    <div class="cart-item">
      <img src="${i.image}" alt="${i.title}">
      <div>
        <div><strong>${i.title}</strong></div>
        <div class="muted">${formatINR(i.price)} × ${i.qty}</div>
      </div>
      <div class="qty">
        <button data-id="${i.productId}" data-d="-1">−</button>
        <span>${i.qty}</span>
        <button data-id="${i.productId}" data-d="1">+</button>
      </div>
    </div>
  `).join("") || `<p>Your cart is empty.</p>`;

  $$("#cartItems .qty button").forEach(b => b.addEventListener("click", () => changeQty(b.dataset.id, Number(b.dataset.d))));

  const subtotal = state.cart.reduce((a,b)=> a + b.price*b.qty, 0);
  $("#subtotal").textContent = formatINR(subtotal);
}

function openCart(open=true){
  $("#cartDrawer").classList.toggle("open", open);
  $("#overlay").classList.toggle("show", open);
}

function initTheme(){
  const pref = localStorage.getItem("theme") || "dark";
  document.documentElement.classList.toggle("light", pref==="light");
  $("#themeToggle").addEventListener("click", () => {
    const light = !document.documentElement.classList.contains("light");
    document.documentElement.classList.toggle("light", light);
    localStorage.setItem("theme", light ? "light" : "dark");
  });
}

async function loadProducts(){
  const res = await fetch("/api/products");
  const data = await res.json();
  state.products = data;
  filterProducts();
  renderChips();
  renderProducts();
}

function initSearch(){
  $("#searchInput").addEventListener("input", renderProducts);
}

function initCart(){
  $("#cartBtn").addEventListener("click", () => openCart(true));
  $("#closeCart").addEventListener("click", () => openCart(false));
  $("#overlay").addEventListener("click", () => openCart(false));
  renderCart();
}

function initCheckout(){
  $("#checkoutBtn").addEventListener("click", () => {
    if (!state.cart.length) return alert("Your cart is empty.");
    $("#checkoutDialog").showModal();
  });
  $("#cancelCheckout").addEventListener("click", () => $("#checkoutDialog").close());

  $("#checkoutForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const customer = {
      name: form.elements["name"].value,
      email: form.elements["email"].value,
      address: form.elements["address"].value
    };
    const total = state.cart.reduce((a,b)=> a + b.price*b.qty, 0);
    const res = await fetch("/api/orders", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ customer, items: state.cart, total })
    });
    if (res.ok){
      const data = await res.json();
      alert("Order placed! ID: " + data.orderId);
      state.cart = [];
      saveCart();
      $("#checkoutDialog").close();
      openCart(false);
    } else {
      alert("Failed to place order. Please try again.");
    }
  });
}

function init(){
  $("#year").textContent = new Date().getFullYear();
  initTheme();
  initSearch();
  initCart();
  initCheckout();
  loadProducts();
}
document.addEventListener("DOMContentLoaded", init);