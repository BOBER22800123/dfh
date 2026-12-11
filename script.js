let cart = JSON.parse(localStorage.getItem('auraCart')) || [];

function updateCartCount() {
  const countEl = document.getElementById('cart-count');
  if (countEl) countEl.textContent = cart.length;
}

function addToCart(name, price) {
  cart.push({ name, price });
  localStorage.setItem('auraCart', JSON.stringify(cart));
  updateCartCount();
  alert(`✦ «${name}» додано до вашого кошика!`);
}

function removeFromCart(index) {
  cart.splice(index, 1);
  localStorage.setItem('auraCart', JSON.stringify(cart));
  renderCart();
  updateCartCount();
}

function renderCart() {
  const container = document.getElementById('cart-items');
  const subtotalEl = document.getElementById('subtotal-price');
  const deliveryEl = document.getElementById('delivery-price');
  const totalEl = document.getElementById('cart-total');
  const checkoutBtn = document.getElementById('checkout-btn');
  if (!container) return;

  if (cart.length === 0) {
    container.innerHTML = `
      <div style="text-align: center; padding: 30px 10px;">
        <p style="color: var(--ink-muted); margin-bottom: 16px;">Ваш кошик наразі порожній</p>
        <a href="catalog.html" class="btn btn-sm">Перейти до вибору засобів</a>
      </div>
    `;
    if (subtotalEl) subtotalEl.textContent = '0 ₴';
    if (deliveryEl) deliveryEl.textContent = '—';
    if (totalEl) totalEl.textContent = '0 ₴';
    if (checkoutBtn) checkoutBtn.style.display = 'none';
    return;
  }

  if (checkoutBtn) checkoutBtn.style.display = 'inline-flex';
  let subtotal = 0;

  container.innerHTML = cart.map((item, index) => {
    subtotal += item.price;
    return `
      <div class="cart-item">
        <div>
          <strong style="font-size: 15px; display: block;">${item.name}</strong>
          <span style="color: var(--gold-dark); font-weight: 600; font-size: 13px;">${item.price} ₴</span>
        </div>
        <button class="remove-btn" onclick="removeFromCart(${index})">Видалити</button>
      </div>
    `;
  }).join('');

  const delivery = subtotal >= 1500 ? 0 : 90;
  const total = subtotal + delivery;

  if (subtotalEl) subtotalEl.textContent = `${subtotal} ₴`;
  if (deliveryEl) deliveryEl.textContent = delivery === 0 ? 'Безкоштовно' : `${delivery} ₴`;
  if (totalEl) totalEl.textContent = `${total} ₴`;
}

function checkout() {
  alert('✦ Дякуємо за замовлення! Ми вже готуємо ваші засоби AURA Beauty до відправки.');
  cart = [];
  localStorage.removeItem('auraCart');
  renderCart();
  updateCartCount();
}

/* Фільтрація товарів у каталозі */
function filterProducts(category, btn) {
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');

  document.querySelectorAll('#catalog-grid .product-card').forEach(card => {
    if (category === 'all' || card.dataset.category === category) {
      card.style.display = 'flex';
    } else {
      card.style.display = 'none';
    }
  });
}

updateCartCount();
renderCart();