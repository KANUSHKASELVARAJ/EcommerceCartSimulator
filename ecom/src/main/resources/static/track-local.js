const trackBtn = document.getElementById('trackBtn');
const resultDiv = document.getElementById('trackingResult');

async function doTrack(tid){
  resultDiv.innerHTML = '<p>Fetching...</p>';

  try {
    // Try backend tracking first (if API is defined)
    if (typeof API !== 'undefined' && API.get) {
      const backendRes = await API.get(`/orders/tracking/${tid}`);
      if (backendRes && backendRes.trackingId) {
        renderTracking(backendRes.trackingId, backendRes.currentStatus, backendRes.timeline);
        return;
      }
    }
  } catch(err){
    console.warn("Backend fetch failed, falling back to local orders", err);
  }

  // Fallback: search localOrders in localStorage
  const local = JSON.parse(localStorage.getItem('localOrders')||'[]');
  const found = local.find(o => o.trackingId === tid);
  if (found) {
    const timeline = ["ORDERED","PACKED","SHIPPED","OUT_FOR_DELIVERY","DELIVERED"];
    const created = new Date(found.createdAt);
    const hours = (Date.now() - created.getTime()) / (1000*60*60);
    const idx = Math.min(timeline.length-1, Math.floor(hours/12));
    renderTracking(found.trackingId, timeline[idx], timeline);
    return;
  }

  // If nothing found
  resultDiv.innerHTML = `<p style="color:red;">No orders found. Please check Tracking ID.</p>`;
}

function renderTracking(trackingId, currentStatus, timeline) {
  resultDiv.innerHTML = `
    <p><strong>Tracking ID:</strong> ${trackingId}</p>
    <p><strong>Current Status:</strong> ${currentStatus}</p>
    <div style="margin-top:12px;display:flex;gap:8px;overflow:auto">
      ${timeline.map(s => `<div style="padding:10px;border-radius:8px;background:${s===currentStatus?'#06b6d4':'#e6eef7'}">${s.replace(/_/g,' ')}</div>`).join('')}
    </div>
  `;
}

function twoDaysFromNow(){
  const d = new Date();
  d.setDate(d.getDate() + 2);
  return d.toDateString();
}

// Button click
trackBtn.addEventListener('click', ()=> {
  const id = document.getElementById('trackingInput').value.trim();
  if (!id) { alert('Enter tracking id'); return; }
  doTrack(id);
});

// Auto-track if tid param present in URL
const params = new URLSearchParams(window.location.search);
if (params.get('tid')) {
  document.getElementById('trackingInput').value = params.get('tid');
  doTrack(params.get('tid'));
}
