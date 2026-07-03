const navToggle = document.querySelector('.nav-toggle');
const siteNav = document.querySelector('.site-nav');

navToggle?.addEventListener('click', () => {
  siteNav?.classList.toggle('open');
});

const contactForm = document.querySelector('.contact-form');
contactForm?.addEventListener('submit', (event) => {
  event.preventDefault();
  alert('Thanks for joining the 04 Era drop list.');
});

// Simple cart handler
const cartCountEl = document.querySelector('.cart-count');
const addButtons = Array.from(document.querySelectorAll('.btn-add-cart'));

function getCartCount() {
  return Number(localStorage.getItem('era_cart_count') || 0);
}

function setCartCount(n) {
  localStorage.setItem('era_cart_count', String(n));
  if (cartCountEl) cartCountEl.textContent = String(n);
}

setCartCount(getCartCount());

addButtons.forEach((btn) => {
  btn.addEventListener('click', (e) => {
    const card = e.currentTarget.closest('.product-card');
    const title = card?.querySelector('h3')?.textContent || 'Item';
    const prev = getCartCount();
    setCartCount(prev + 1);
    showCartToast(`${title} added to cart`);
  });
});

function showCartToast(message) {
  let toast = document.querySelector('.cart-toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.className = 'cart-toast';
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  requestAnimationFrame(() => toast.classList.add('show'));
  clearTimeout(toast._hideTimeout);
  toast._hideTimeout = setTimeout(() => {
    toast.classList.remove('show');
  }, 2000);
}
