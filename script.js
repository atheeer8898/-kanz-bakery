const products = [
  { id: 'croissant', name: 'Honey Almond Croissant', category: 'Pastries', price: 4.75, description: 'Flaky butter croissant filled with almond cream and finished with local honey.', image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=700&q=80' },
  { id: 'danish', name: 'Berry Cream Danish', category: 'Pastries', price: 4.25, description: 'Golden pastry topped with vanilla cream, raspberries, and blueberries.', image: 'https://images.unsplash.com/photo-1509365465985-25d11c17e812?auto=format&fit=crop&w=700&q=80' },
  { id: 'sourdough', name: 'Classic Sourdough Loaf', category: 'Breads', price: 7.5, description: 'Naturally leavened loaf with a crisp crust and tender open crumb.', image: 'https://images.unsplash.com/photo-1549931319-a545dcf3bc73?auto=format&fit=crop&w=700&q=80' },
  { id: 'baguette', name: 'Parisian Baguette', category: 'Breads', price: 3.95, description: 'Long, crisp baguette baked throughout the day for maximum freshness.', image: 'https://images.unsplash.com/photo-1608198093002-ad4e005484ec?auto=format&fit=crop&w=700&q=80' },
  { id: 'chocolate-cake', name: 'Velvet Chocolate Cake', category: 'Cakes', price: 34, description: 'Three layers of rich cocoa sponge with silky chocolate buttercream.', image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=700&q=80' },
  { id: 'strawberry-cake', name: 'Strawberry Chantilly Cake', category: 'Cakes', price: 38, description: 'Vanilla sponge, fresh strawberries, and light chantilly cream.', image: 'https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?auto=format&fit=crop&w=700&q=80' },
  { id: 'macarons', name: 'Signature Macaron Box', category: 'Desserts', price: 16, description: 'Six colorful macarons with pistachio, rose, vanilla, and chocolate flavors.', image: 'https://images.unsplash.com/photo-1558326567-98ae2405596b?auto=format&fit=crop&w=700&q=80' },
  { id: 'tart', name: 'Caramel Pecan Tart', category: 'Desserts', price: 5.75, description: 'Buttery tart shell filled with caramel custard and toasted pecans.', image: 'https://images.unsplash.com/photo-1519915028121-7d3463d20b13?auto=format&fit=crop&w=700&q=80' }
];

const CART_KEY = 'kanzBakeryCart';
const RATINGS_KEY = 'kanzBakeryRatings';
let activeCategory = 'All';
let cart = readStorage(CART_KEY, {});
let ratings = readStorage(RATINGS_KEY, {});

const formatCurrency = value => `$${value.toFixed(2)}`;

function readStorage(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key)) || fallback;
  } catch {
    return fallback;
  }
}

function saveState() {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  localStorage.setItem(RATINGS_KEY, JSON.stringify(ratings));
}

function initNavigation() {
  const toggle = document.querySelector('.nav-toggle');
  const links = document.querySelector('.nav-links');
  toggle.addEventListener('click', () => {
    const isOpen = links.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(isOpen));
  });
  links.addEventListener('click', event => {
    if (event.target.matches('a')) {
      links.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    }
  });
}

function renderCategories() {
  const categories = ['All', ...new Set(products.map(product => product.category))];
  document.getElementById('categoryTabs').innerHTML = categories.map(category => `
    <button class="category-tab ${category === activeCategory ? 'active' : ''}" type="button" data-category="${category}">${category}</button>
  `).join('');
}

function renderStars(productId) {
  const rating = ratings[productId] || 0;
  return `<div class="stars" aria-label="Rate item">${[1, 2, 3, 4, 5].map(star => `
    <button class="star ${star <= rating ? 'active' : ''}" type="button" data-rate="${star}" data-product="${productId}" aria-label="Rate ${star} stars">★</button>
  `).join('')}</div>`;
}

function renderProducts() {
  const visibleProducts = activeCategory === 'All' ? products : products.filter(product => product.category === activeCategory);
  document.getElementById('productGrid').innerHTML = visibleProducts.map(product => `
    <article class="product-card reveal">
      <img src="${product.image}" alt="${product.name}" loading="lazy" />
      <div class="product-body">
        <div class="product-meta"><h3>${product.name}</h3><span class="price">${formatCurrency(product.price)}</span></div>
        <p>${product.description}</p>
        ${renderStars(product.id)}
        <div class="quantity-row">
          <input class="qty-input" type="number" min="1" max="99" value="1" aria-label="Quantity for ${product.name}" data-qty="${product.id}" />
          <button class="btn btn-secondary" type="button" data-add="${product.id}">Add to Cart</button>
        </div>
      </div>
    </article>
  `).join('');
}

function addToCart(productId, quantity = 1) {
  cart[productId] = (cart[productId] || 0) + Number(quantity);
  saveState();
  renderCart();
}

function renderCart() {
  const entries = Object.entries(cart).filter(([, quantity]) => quantity > 0);
  const cartItems = document.getElementById('cartItems');
  if (!entries.length) {
    cartItems.innerHTML = '<div class="empty-state">Your cart is empty. Add something delicious from the menu.</div>';
  } else {
    cartItems.innerHTML = entries.map(([id, quantity]) => {
      const product = products.find(item => item.id === id);
      return `
        <div class="cart-item">
          <img src="${product.image}" alt="${product.name}" />
          <div><h3>${product.name}</h3><p>${formatCurrency(product.price)} each</p></div>
          <div class="cart-actions">
            <button class="icon-btn" type="button" data-decrease="${id}" aria-label="Decrease ${product.name}">−</button>
            <input class="cart-qty" type="number" min="1" max="99" value="${quantity}" data-cart-qty="${id}" aria-label="Cart quantity for ${product.name}" />
            <button class="icon-btn" type="button" data-increase="${id}" aria-label="Increase ${product.name}">+</button>
            <strong>${formatCurrency(product.price * quantity)}</strong>
            <button class="icon-btn" type="button" data-remove="${id}" aria-label="Remove ${product.name}">×</button>
          </div>
        </div>
      `;
    }).join('');
  }
  const totalItems = entries.reduce((sum, [, quantity]) => sum + quantity, 0);
  const total = entries.reduce((sum, [id, quantity]) => sum + products.find(product => product.id === id).price * quantity, 0);
  document.getElementById('summaryItems').textContent = totalItems;
  document.getElementById('navCartCount').textContent = totalItems;
  document.getElementById('cartTotal').textContent = formatCurrency(total);
}

function renderCateringItems() {
  document.getElementById('cateringItems').innerHTML = products.map(product => `
    <label class="catering-row">
      <span>${product.name}</span>
      <input type="number" min="0" max="500" value="0" name="catering-${product.id}" aria-label="Catering quantity for ${product.name}" />
    </label>
  `).join('');
}

function validateCateringForm(form) {
  const message = document.getElementById('formMessage');
  const selectedItems = [...form.querySelectorAll('[name^="catering-"]')].some(input => Number(input.value) > 0);
  message.className = 'form-message';
  if (!form.checkValidity()) {
    message.textContent = 'Please complete all required fields with valid information.';
    message.classList.add('error');
    form.reportValidity();
    return false;
  }
  if (!selectedItems) {
    message.textContent = 'Please select at least one bakery item for catering.';
    message.classList.add('error');
    return false;
  }
  message.textContent = 'Thank you! Your catering request has been prepared. Kanz Bakery will contact you soon.';
  message.classList.add('success');
  form.reset();
  return true;
}

function bindEvents() {
  document.getElementById('categoryTabs').addEventListener('click', event => {
    const button = event.target.closest('[data-category]');
    if (!button) return;
    activeCategory = button.dataset.category;
    renderCategories();
    renderProducts();
  });

  document.getElementById('productGrid').addEventListener('click', event => {
    const ratingButton = event.target.closest('[data-rate]');
    const addButton = event.target.closest('[data-add]');
    if (ratingButton) {
      ratings[ratingButton.dataset.product] = Number(ratingButton.dataset.rate);
      saveState();
      renderProducts();
    }
    if (addButton) {
      const quantityInput = document.querySelector(`[data-qty="${addButton.dataset.add}"]`);
      addToCart(addButton.dataset.add, Math.max(1, Number(quantityInput.value) || 1));
    }
  });

  document.getElementById('cartItems').addEventListener('click', event => {
    const increase = event.target.closest('[data-increase]');
    const decrease = event.target.closest('[data-decrease]');
    const remove = event.target.closest('[data-remove]');
    if (increase) cart[increase.dataset.increase] += 1;
    if (decrease) cart[decrease.dataset.decrease] = Math.max(0, cart[decrease.dataset.decrease] - 1);
    if (remove) delete cart[remove.dataset.remove];
    saveState();
    renderCart();
  });

  document.getElementById('cartItems').addEventListener('change', event => {
    const input = event.target.closest('[data-cart-qty]');
    if (!input) return;
    cart[input.dataset.cartQty] = Math.max(1, Number(input.value) || 1);
    saveState();
    renderCart();
  });

  document.getElementById('clearCartBtn').addEventListener('click', () => {
    cart = {};
    saveState();
    renderCart();
  });

  document.getElementById('checkoutBtn').addEventListener('click', () => {
    document.getElementById('catering').scrollIntoView({ behavior: 'smooth' });
  });

  document.getElementById('cateringForm').addEventListener('submit', event => {
    event.preventDefault();
    validateCateringForm(event.currentTarget);
  });
}

function init() {
  document.getElementById('year').textContent = new Date().getFullYear();
  initNavigation();
  renderCategories();
  renderProducts();
  renderCart();
  renderCateringItems();
  bindEvents();
}

document.addEventListener('DOMContentLoaded', init);
