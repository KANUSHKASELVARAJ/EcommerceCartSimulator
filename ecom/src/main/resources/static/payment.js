let chosenMethod = null;
const payMessage = document.getElementById('payMessage');

// Payment method buttons
document.getElementById('payUPI').addEventListener('click', ()=> {
  chosenMethod='UPI';
  payMessage.textContent='You chose UPI - you will be redirected to a mock payment.';
});

document.getElementById('payCard').addEventListener('click', ()=> {
  chosenMethod='CARD';
  payMessage.textContent='You chose Card - enter details (mock).';
});

document.getElementById('payCOD').addEventListener('click', ()=> {
  chosenMethod='COD';
  payMessage.textContent='You chose Cash On Delivery - pay to delivery person.';
});

// Confirm payment button
document.getElementById('confirmBtn').addEventListener('click', async ()=> {
  if (!chosenMethod) {
    alert('Choose a payment method');
    return;
  }

  let cart = JSON.parse(localStorage.getItem('cart') || '[]');
  if (!cart.length) {
    alert('Cart empty');
    return;
  }

  const address = JSON.parse(sessionStorage.getItem('checkoutAddress') || '{}');
  const total = cart.reduce((s,i)=> s + i.price*i.quantity, 0);

  // Prepare order object for backend
  const order = {
    totalAmount: total,
    address: JSON.stringify(address),
    items: cart.map(i => ({
      name: i.name,
      price: i.price,
      quantity: i.quantity
    }))
  };

  try {
    const res = await fetch('http://localhost:8081/api/orders/place', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(order)
    });

    const data = await res.json();

    if(data.trackingId){
      localStorage.removeItem('cart'); // clear cart
      alert(`✅ Payment Successful!\nTracking ID: ${data.trackingId}\nEstimated delivery: ${twoDaysFromNow()}`);
      window.location.href = 'track.html?tid=' + data.trackingId;
    } else {
      alert('❌ Something went wrong while placing order');
    }

  } catch(err) {
    console.error(err);
    alert('❌ Something went wrong while placing order');
  }
});

// Function to calculate 2 days from now
function twoDaysFromNow(){
  const d = new Date();
  d.setDate(d.getDate()+2);
  return d.toDateString();
}
