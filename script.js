// Front-end cart practice. No payments or customer data.
let cartTotal = 0;
const total = document.getElementById('cart-total');
document.querySelectorAll('.click-button').forEach(button => {
  button.addEventListener('click', () => {
    const price = Number.parseFloat(button.closest('.card').querySelector('span').textContent);
    if (!Number.isFinite(price)) return;
    cartTotal += price;
    total.textContent = 'Cart ($' + cartTotal.toFixed(0) + ')';
    button.textContent = 'ADDED ✓';
    setTimeout(() => { button.textContent = 'ADD TO CART'; }, 900);
  });
});
document.getElementById('cart-link').addEventListener('click', () => {
  window.alert('Demo cart total: $' + cartTotal.toFixed(0) + '. No checkout or payment is connected.');
});
document.getElementById('newsletter-form').addEventListener('submit', event => {
  event.preventDefault();
  document.getElementById('newsletter-status').textContent = 'Demo only: no email was sent or saved.';
});
