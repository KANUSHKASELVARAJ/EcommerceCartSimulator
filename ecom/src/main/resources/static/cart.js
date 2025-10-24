const cartList = document.getElementById('cartList');
const continueShopping = document.getElementById('continueShopping');
const proceedPay = document.getElementById('proceedPay');

function loadCartPage() {
  const cart = JSON.parse(localStorage.getItem('cart') || '[]');
  const el = cartList;
  const totalEl = document.getElementById('cartTotal');
  if (!el) return;

  if (cart.length === 0) { 
    el.innerHTML = '<p>Your cart is empty.</p>'; 
    totalEl.textContent = 'Total Amount: ₹0';
    return; 
  }

  let total = 0; // Initialize total amount

  el.innerHTML = cart.map((it, idx) => {
    const subtotal = it.quantity * it.price;
    total += subtotal; // add to total

    return `
      <div style="display:flex;justify-content:space-between;padding:10px;border-radius:8px;background:#f8fafc;margin-bottom:10px">
        <div>
          <strong>${it.name}</strong>
          <div>Qty: ${it.quantity}</div>
          <div>Price: ₹${it.price} each</div>
        </div>
        <div style="text-align:right">
          <div>Subtotal ₹${subtotal.toFixed(0)}</div>
          <button onclick="removeFromCart(${idx})" style="margin-top:8px;background:#ef4444;color:white;padding:6px;border-radius:6px">Remove</button>
        </div>
      </div>
    `;
  }).join('');

  totalEl.textContent = 'Total Amount: ₹' + total.toFixed(0);
}

function removeFromCart(idx) {
  let cart = JSON.parse(localStorage.getItem('cart') || '[]');
  cart.splice(idx, 1);
  localStorage.setItem('cart', JSON.stringify(cart));
  loadCartPage();
}

// Buttons
continueShopping.addEventListener('click', () => window.location.href = 'index.html');
proceedPay.addEventListener('click', () => {
  // Validate address
  const flat = document.getElementById('flat').value.trim();
  const street = document.getElementById('street').value.trim();
  const city = document.getElementById('city').value.trim();
  const phone = document.getElementById('phone').value.trim();

  if (!flat || !street || !city || !phone) {
    alert('Please fill delivery address');
    return;
  }

  // Store address information temporarily and go to payment
  const address = {
    flat,
    street,
    city,
    phone,
    instructions: document.getElementById('instructions').value.trim()
  };
  sessionStorage.setItem('checkoutAddress', JSON.stringify(address));
  window.location.href = 'payment.html';
});

// Initial load
loadCartPage();
