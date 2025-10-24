// payment.js
let chosenMethod = null;
const payMessage = document.getElementById('payMessage');
document.getElementById('payUPI').addEventListener('click', ()=> { chosenMethod='UPI'; payMessage.textContent='You chose UPI - you will be redirected to a mock payment.'; });
document.getElementById('payCard').addEventListener('click', ()=> { chosenMethod='CARD'; payMessage.textContent='You chose Card - enter details (mock).'; });
document.getElementById('payCOD').addEventListener('click', ()=> { chosenMethod='COD'; payMessage.textContent='You chose Cash On Delivery - pay to delivery person.'; });

document.getElementById('confirmBtn').addEventListener('click', async ()=>{
  if (!chosenMethod) { alert('Choose a payment method'); return; }
  // simulate payment success (skip backend /orders/place)
  let cart = JSON.parse(localStorage.getItem('cart')||'[]');
  if (!cart.length) { alert('Cart empty'); return; }
  const address = JSON.parse(sessionStorage.getItem('checkoutAddress')||'{}');
  // create a local order with tracking id
  const track = 'TRK-' + Math.random().toString(36).slice(2,10).toUpperCase();
  const total = cart.reduce((s,i)=>s + i.price*i.quantity, 0);
  const order = {
    id: Date.now(),
    trackingId: track,
    items: cart,
    address,
    totalAmount: total,
    status: 'PLACED',
    createdAt: new Date().toISOString()
  };
  // save to local orders list
  const orders = JSON.parse(localStorage.getItem('localOrders')||'[]');
  orders.push(order);
  localStorage.setItem('localOrders', JSON.stringify(orders));
  // clear cart
  localStorage.removeItem('cart');
  alert(`✅ Payment Successful!\nTracking ID: ${track}\nEstimated delivery: ${twoDaysFromNow()}`);
  // redirect to track page
  window.location.href = 'track.html?tid=' + track;
});
