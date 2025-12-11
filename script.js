
// script.js - basic interactions: smooth scroll, fake checkout & sample handlers
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const href = a.getAttribute('href');
    if(href.length>1){ e.preventDefault(); document.querySelector(href).scrollIntoView({behavior:'smooth'}); }
  });
});
function handleCheckout(e){
  e.preventDefault();
  alert('Checkout simulated — in a real site integrate Stripe/PayPal here. Thank you!');
}
function handleSample(e){
  e.preventDefault();
  const email = document.getElementById('email').value;
  if(!email){ alert('Please provide a valid email.'); return; }
  alert('Sample sent to ' + email + ' (simulated). Check your inbox.');
}
