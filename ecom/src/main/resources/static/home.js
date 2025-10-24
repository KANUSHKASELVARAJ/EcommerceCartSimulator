// ============================
// Home Page Script
// ============================

const productsGrid = document.getElementById('productsGrid');
const navUser = document.getElementById('navUser');

let productsCache = [];

// ============================
// Show Logged-in User
// ============================
const u = JSON.parse(localStorage.getItem('user') || 'null');
navUser.textContent = u ? u.username : 'Guest';

// ============================
// Load Products
// ============================
async function loadProducts() {
  productsGrid.innerHTML = '<p>Loading products...</p>';
  let res = await API.get('/products');

  // If backend fails, use fallback products
  if (res.error || !Array.isArray(res)) {
    res = [
      { id: 1, name: "Budget Earbuds", category: "Electronics", price: 599, mrp: 999, description: "Affordable earbuds" },
      { id: 2, name: "Classic T-Shirt", category: "Clothing", price: 299, mrp: 499, description: "Comfort tee" },
      { id: 3, name: "Smart LED Bulb", category: "Home", price: 349, mrp: 599, description: "Energy efficient" },
      { id: 4, name: "Budget Powerbank", category: "Electronics", price: 799, mrp: 1299, description: "10000mAh capacity" },
      { id: 5, name: "Wireless Mouse", category: "Electronics", price: 699, mrp: 999, description: "Ergonomic design" },
      { id: 6, name: "Coffee Mug", category: "Home", price: 249, mrp: 399, description: "Ceramic mug" },
    ];
  }

  productsCache = res;
  localStorage.setItem('productsCache', JSON.stringify(productsCache));
  renderProducts(productsCache);
}

// ============================
// Render Product Cards
// ============================
function renderProducts(list) {
  productsGrid.innerHTML = '';
  if (!list || list.length === 0) {
    productsGrid.innerHTML = '<p>No products found.</p>';
    return;
  }

  list.forEach(p => {
    const card = document.createElement('div');
    card.className = 'card';
    const img = p.imageUrl || 'https://placehold.co/400x240';
    card.innerHTML = `
      <img src="${img}" alt="${p.name}" style="width:100%;height:140px;object-fit:cover;border-radius:8px"/>
      <h4>${p.name}</h4>
      <p>${p.description || ''}</p>
      <p class="price">₹${p.price}</p>
      <div class="actions">
        <button class="small-btn" onclick="addToCartFromHome(${p.id})">Add to Cart</button>
        <button class="small-btn" onclick="addToWishlistFromHome(${p.id})">💖 Add to Wishlist</button>
      </div>
    `;
    productsGrid.appendChild(card);
  });
}

// ============================
// Cart & Wishlist Functions
// ============================
function addToCartFromHome(id) {
  const p = productsCache.find(x => x.id === id);
  if (!p) return alert('Product not found');
  let cart = JSON.parse(localStorage.getItem('cart') || '[]');
  const found = cart.find(x => x.id === id);
  if (found) found.quantity++;
  else cart.push({ ...p, quantity: 1 });
  localStorage.setItem('cart', JSON.stringify(cart));
  alert(`${p.name} added to cart`);
}

function addToWishlistFromHome(id) {
  const p = productsCache.find(x => x.id === id);
  if (!p) return alert('Product not found');
  let wl = JSON.parse(localStorage.getItem('wishlist') || '[]');
  if (wl.some(x => x.id === id)) return alert('Already in wishlist');
  wl.push(p);
  localStorage.setItem('wishlist', JSON.stringify(wl));
  alert(`${p.name} added to wishlist`);
}

// ============================
// Search, Filter, Budget
// ============================
function searchProducts() {
  const q = document.getElementById('searchBox').value.trim().toLowerCase();
  if (!q) return renderProducts(productsCache);
  renderProducts(productsCache.filter(p =>
    p.name.toLowerCase().includes(q) ||
    (p.category || '').toLowerCase().includes(q)
  ));
}

function applyCategory(cat) {
  if (!cat) return renderProducts(productsCache);
  renderProducts(productsCache.filter(p => p.category === cat));
}

function applyBudget() {
  const b = parseFloat(document.getElementById('budgetInput').value);
  if (!b) return alert('Enter a valid budget');
  renderProducts(productsCache.filter(p => p.price <= b));
}

// ============================
// Logout
// ============================
function logout() {
  localStorage.removeItem('user');
  location.href = 'login.html';
}

// ============================
// Init
// ============================
loadProducts();
