// script.js (shared)
function logout(){
  localStorage.removeItem('user');
  window.location.href = 'login.html';
}

// helper: friendly date two days from now
function twoDaysFromNow() {
  const d = new Date();
  d.setDate(d.getDate()+2);
  return d.toDateString();
}
