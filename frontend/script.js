const products = [
  { id:1, name:'Hinoki Cutting Board', category:'kitchen', price:1850, emoji:'🪵', desc:'Hand-carved Japanese cypress. Naturally antibacterial.', badge:'Bestseller', bg:'#f0ebe3' },
  { id:2, name:'Pour-Over Coffee Set', category:'kitchen', price:3200, emoji:'☕', desc:'Borosilicate glass dripper with walnut stand.', bg:'#e8e0d4' },
  { id:3, name:'Ceramic Salt Cellar', category:'kitchen', price:680, emoji:'🏺', desc:'Wheel-thrown stoneware with pinewood lid.', bg:'#e4ddd5' },
  { id:4, name:'Linen Apron', category:'kitchen', price:1200, emoji:'👨‍🍳', desc:'Heavyweight Belgian linen, adjustable cross-back.', bg:'#ede7db' },
  { id:5, name:'Brass Fountain Pen', category:'stationery', price:2800, emoji:'✒️', desc:'Solid brass body, medium nib, converter included.', badge:'New', bg:'#ebe5d8' },
  { id:6, name:'Traveler\'s Notebook', category:'stationery', price:950, emoji:'📓', desc:'Genuine leather cover, refillable insert system.', bg:'#e8e2d4' },
  { id:7, name:'Desk Organiser', category:'stationery', price:1450, emoji:'🗂️', desc:'Solid walnut with brass joinery. Three compartments.', bg:'#ece6d9' },
  { id:8, name:'Washi Tape Set', category:'stationery', price:320, emoji:'🎀', desc:'12 rolls of artisanal Japanese rice paper tape.', bg:'#f0eade' },
  { id:9, name:'Beeswax Candle', category:'living', price:580, emoji:'🕯️', desc:'100% beeswax, cotton wick. 60-hour burn time.', bg:'#ede8dc' },
  { id:10, name:'Merino Throw', category:'living', price:4500, emoji:'🧣', desc:'Extra-fine merino from New Zealand. Cloud-soft.', badge:'Premium', bg:'#e9e3d6' },
  { id:11, name:'Bergamot Hand Cream', category:'personal', price:420, emoji:'🧴', desc:'Shea butter, cold-pressed oils. Fragrance-free option.', bg:'#f2ece3' },
  { id:12, name:'Bamboo Toothbrush Set', category:'personal', price:340, emoji:'🪥', desc:'Charcoal-infused bristles, compostable handles. Set of 4.', bg:'#eae4d8' },
];

let cart = [];
let currentStep = 'info';
let currentFilter = 'all';

function renderProducts(filter='all') {
  const grid = document.getElementById('productGrid');
  const filtered = filter === 'all' ? products : products.filter(p => p.category === filter);
  document.getElementById('productCount').textContent = `${filtered.length} item${filtered.length !== 1 ? 's' : ''}`;
  grid.innerHTML = filtered.map(p => `
    <div class="product-card">
      <div class="product-image" style="background: ${p.bg}">
        <span style="font-size: 3.5rem;">${p.emoji}</span>
        ${p.badge ? `<span class="product-badge">${p.badge}</span>` : ''}
      </div>
      <div class="product-info">
        <div class="product-category">${p.category}</div>
        <div class="product-name">${p.name}</div>
        <div class="product-desc">${p.desc}</div>
        <div class="product-footer">
          <div class="product-price"><span class="currency">₹</span>${p.price.toLocaleString('en-IN')}</div>
          <button class="add-btn" id="addbtn-${p.id}" onclick="addToCart(${p.id})">Add to cart</button>
        </div>
      </div>
    </div>
  `).join('');
}

function filterProducts(cat, btn) {
  currentFilter = cat;
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  renderProducts(cat);
}

function addToCart(id) {
  const p = products.find(p => p.id === id);
  const existing = cart.find(c => c.id === id);
  if (existing) existing.qty++;
  else cart.push({ ...p, qty: 1 });
  updateCartCount();
  const btn = document.getElementById(`addbtn-${id}`);
  if (btn) {
    btn.textContent = 'Added ✓';
    btn.classList.add('added');
    setTimeout(() => { btn.textContent = 'Add to cart'; btn.classList.remove('added'); }, 1500);
  }
  showToast(`${p.name} added to cart`);
}

function updateCartCount() {
  const total = cart.reduce((s, c) => s + c.qty, 0);
  document.getElementById('cartCount').textContent = total;
}

function openCart() {
  renderCart();
  document.getElementById('cartOverlay').classList.add('open');
}

function closeCart() {
  document.getElementById('cartOverlay').classList.remove('open');
}

function renderCart() {
  const el = document.getElementById('cartItems');
  const footer = document.getElementById('cartFooter');
  if (!cart.length) {
    el.innerHTML = `<div class="cart-empty"><span>🛒</span><p>Your cart is empty.<br>Add some items to get started.</p></div>`;
    footer.innerHTML = '';
    return;
  }
  el.innerHTML = cart.map(item => `
    <div class="cart-item">
      <div class="cart-item-icon">${item.emoji}</div>
      <div class="cart-item-details">
        <div class="cart-item-name">${item.name}</div>
        <div class="cart-item-variant">${item.category}</div>
        <div class="qty-ctrl">
          <button class="qty-btn" onclick="changeQty(${item.id}, -1)">−</button>
          <span class="qty-num">${item.qty}</span>
          <button class="qty-btn" onclick="changeQty(${item.id}, 1)">+</button>
        </div>
      </div>
      <div class="cart-item-right">
        <div class="cart-item-price">₹${(item.price * item.qty).toLocaleString('en-IN')}</div>
        <button class="remove-btn" onclick="removeItem(${item.id})">Remove</button>
      </div>
    </div>
  `).join('');

  const subtotal = cart.reduce((s, c) => s + c.price * c.qty, 0);
  const shipping = subtotal >= 2500 ? 0 : 99;
  const total = subtotal + shipping;

  footer.innerHTML = `
    <div class="cart-subtotals">
      <div class="cart-row"><span>Subtotal</span><span>₹${subtotal.toLocaleString('en-IN')}</span></div>
      <div class="cart-row"><span>Shipping</span><span>${shipping === 0 ? 'Free' : '₹' + shipping}</span></div>
      <div class="cart-row total"><span>Total</span><span>₹${total.toLocaleString('en-IN')}</span></div>
    </div>
    <button class="checkout-btn" onclick="goToCheckout()">Proceed to Checkout</button>
    <button class="continue-btn" onclick="closeCart()">Continue Shopping</button>
  `;
}

function changeQty(id, delta) {
  const item = cart.find(c => c.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) cart = cart.filter(c => c.id !== id);
  updateCartCount();
  renderCart();
}

function removeItem(id) {
  cart = cart.filter(c => c.id !== id);
  updateCartCount();
  renderCart();
}

function goToCheckout() {
  closeCart();
  document.getElementById('shop-section').classList.add('hidden');
  document.getElementById('checkout-section').classList.add('open');
  document.getElementById('confirm-section').classList.remove('open');
  renderOrderSummary();
  goToStep('info');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function showShop() {
  document.getElementById('shop-section').classList.remove('hidden');
  document.getElementById('checkout-section').classList.remove('open');
  document.getElementById('confirm-section').classList.remove('open');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function renderOrderSummary() {
  const subtotal = cart.reduce((s, c) => s + c.price * c.qty, 0);
  const shipping = subtotal >= 2500 ? 0 : 99;
  const total = subtotal + shipping;
  const items = cart.map(item => `
    <div class="summary-item">
      <div class="summary-item-icon">${item.emoji}<span class="summary-qty">${item.qty}</span></div>
      <div class="summary-item-name">${item.name}<small>₹${item.price.toLocaleString('en-IN')} each</small></div>
      <div class="summary-item-price">₹${(item.price * item.qty).toLocaleString('en-IN')}</div>
    </div>
  `).join('');
  document.getElementById('orderSummary').innerHTML = `
    <h3>Order Summary</h3>
    ${items}
    <div class="summary-totals">
      <div class="summary-row"><span>Subtotal</span><span>₹${subtotal.toLocaleString('en-IN')}</span></div>
      <div class="summary-row"><span>Shipping</span><span>${shipping === 0 ? 'Free' : '₹' + shipping}</span></div>
      <div class="summary-row grand"><span>Total</span><span>₹${total.toLocaleString('en-IN')}</span></div>
    </div>
  `;
}

let completedSteps = [];
function goToStep(step) {
  ['info','shipping','payment'].forEach(s => {
    document.getElementById('step-' + s).style.display = 'none';
    const tab = document.getElementById('tab-' + s);
    tab.classList.remove('active');
    if (completedSteps.includes(s) && s !== step) tab.classList.add('done');
    else tab.classList.remove('done');
  });
  document.getElementById('step-' + step).style.display = 'block';
  document.getElementById('tab-' + step).classList.add('active');
  currentStep = step;
  if (!completedSteps.includes(step)) completedSteps.push(step);
}

function selectPay(btn, type) {
  document.querySelectorAll('.pay-opt').forEach(b => b.classList.remove('selected'));
  btn.classList.add('selected');
  document.getElementById('card-fields').style.display = type === 'card' ? 'block' : 'none';
  document.getElementById('upi-fields').style.display = type === 'upi' ? 'block' : 'none';
  document.getElementById('cod-fields').style.display = type === 'cod' ? 'block' : 'none';
}

async function placeOrder() {
  const subtotal = cart.reduce((s, c) => s + c.price * c.qty, 0);
  const shipping = subtotal >= 2500 ? 0 : 99;
  const total = subtotal + shipping;

  const orderData = {
    email: document.getElementById("email").value,
    name: document.getElementById("firstName").value + " " + document.getElementById("lastName").value,
    address: document.getElementById("address").value,
    items: cart,
    total: total
  };

  try {
    await fetch("http://localhost:5000/send-order", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(orderData)
    });

    alert("Order placed! Email sent ✅");

  } catch (err) {
    alert("Order placed but email failed ❌");
  }

  // existing confirmation UI
  const orderNum = '#ARO-' + Math.floor(10000 + Math.random() * 90000);
  document.getElementById('confirmOrderNum').textContent = orderNum;

  document.getElementById('shop-section').classList.add('hidden');
  document.getElementById('checkout-section').classList.remove('open');
  document.getElementById('confirm-section').classList.add('open');
  resetShop();
}

function resetShop() {
  cart = [];
  completedSteps = [];
  updateCartCount();
}

function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 2200);
}

renderProducts();