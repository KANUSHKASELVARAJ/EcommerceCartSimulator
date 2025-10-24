// wishlist.js
const wl = document.getElementById('wl');
function loadWishlist(){
  const list = JSON.parse(localStorage.getItem('wishlist')||'[]');
  if (!list.length) { wl.innerHTML = '<p>No wishlist items.</p>'; return; }
  wl.innerHTML = list.map(i=>`
    <div style="display:flex;justify-content:space-between;align-items:center;padding:12px;border-radius:10px;margin-bottom:10px;background:#fff">
      <div>
        <strong>${i.name}</strong>
        <div>₹${i.price}</div>
      </div>
      <div style="display:flex;gap:8px">
        <button onclick="moveToCart(${i.id})" style="background:#34d399;color:white;padding:8px;border-radius:8px">Move to Cart</button>
        <button onclick="removeWL(${i.id})" style="background:#ef4444;color:white;padding:8px;border-radius:8px">Remove</button>
      </div>
    </div>
  `).join('');
}
function moveToCart(id){
  const list = JSON.parse(localStorage.getItem('wishlist')||'[]');
  const item = list.find(x=>x.id===id);
  if (!item) return;
  let cart = JSON.parse(localStorage.getItem('cart')||'[]');
  if (!cart.some(x=>x.id===id)) cart.push({...item, quantity:1});
  localStorage.setItem('cart', JSON.stringify(cart));
  removeWL(id);
  alert('Moved to cart');
}
function removeWL(id){
  let list = JSON.parse(localStorage.getItem('wishlist')||'[]');
  list = list.filter(x=>x.id!==id);
  localStorage.setItem('wishlist', JSON.stringify(list));
  loadWishlist();
}
loadWishlist();
