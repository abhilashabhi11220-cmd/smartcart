// =============================================
// ABHI & ACHAL E-Commerce — Main JavaScript
// =============================================

// === Navbar scroll effect ===
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar?.classList.add('scrolled');
  } else {
    navbar?.classList.remove('scrolled');
  }
});

// === Mobile menu ===
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');
hamburger?.addEventListener('click', () => {
  navLinks?.classList.toggle('open');
  hamburger.classList.toggle('active');
});

// === Cart state ===
let cart = JSON.parse(localStorage.getItem('aa_cart') || '[]');
let wishlist = JSON.parse(localStorage.getItem('aa_wishlist') || '[]');

function saveCart() {
  localStorage.setItem('aa_cart', JSON.stringify(cart));
  updateCartCount();
}
function saveWishlist() {
  localStorage.setItem('aa_wishlist', JSON.stringify(wishlist));
}

function updateCartCount() {
  const total = cart.reduce((sum, item) => sum + item.qty, 0);
  document.querySelectorAll('.cart-count').forEach(el => {
    el.textContent = total;
    el.style.display = total > 0 ? 'flex' : 'none';
  });
}

// === Add to cart ===
function addToCart(id, name, price, emoji) {
  const existing = cart.find(i => i.id === id);
  if (existing) {
    existing.qty++;
  } else {
    cart.push({ id, name, price, emoji, qty: 1 });
  }
  saveCart();
  showToast(`🛒 ${name} added to cart!`, 'success');
}

// === Wishlist toggle ===
function toggleWishlist(btn, id, name) {
  const idx = wishlist.indexOf(id);
  if (idx === -1) {
    wishlist.push(id);
    btn.classList.add('active');
    btn.textContent = '❤️';
    showToast(`❤️ ${name} added to wishlist!`);
  } else {
    wishlist.splice(idx, 1);
    btn.classList.remove('active');
    btn.textContent = '🤍';
    showToast(`${name} removed from wishlist.`);
  }
  saveWishlist();
}

// === Toast notifications ===
function showToast(message, type = '') {
  const container = document.getElementById('toastContainer') || createToastContainer();
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `<span>${message}</span>`;
  container.appendChild(toast);
  setTimeout(() => {
    toast.style.animation = 'slideInRight 0.3s ease reverse';
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}

function createToastContainer() {
  const el = document.createElement('div');
  el.className = 'toast-container';
  el.id = 'toastContainer';
  document.body.appendChild(el);
  return el;
}

// === Scroll reveal ===
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));
  updateCartCount();
  generateParticles();
  startDealTimer();
  initActiveNav();
});

// === Particles ===
function generateParticles() {
  const container = document.querySelector('.hero-particles');
  if (!container) return;
  for (let i = 0; i < 20; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    p.style.left = Math.random() * 100 + '%';
    p.style.animationDuration = (8 + Math.random() * 12) + 's';
    p.style.animationDelay = (Math.random() * 10) + 's';
    p.style.width = p.style.height = (1 + Math.random() * 2) + 'px';
    container.appendChild(p);
  }
}

// === Deal timer ===
function startDealTimer() {
  const timerEl = document.getElementById('dealTimer');
  if (!timerEl) return;
  let endTime = new Date();
  endTime.setHours(endTime.getHours() + 5);
  endTime.setMinutes(endTime.getMinutes() + 42);

  function updateTimer() {
    const now = new Date();
    const diff = endTime - now;
    if (diff <= 0) { timerEl.textContent = '00:00:00'; return; }
    const h = Math.floor(diff / 3600000);
    const m = Math.floor((diff % 3600000) / 60000);
    const s = Math.floor((diff % 60000) / 1000);
    timerEl.textContent = `${String(h).padStart(2,'0')}:${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`;
    setTimeout(updateTimer, 1000);
  }
  updateTimer();
}

// === Active nav link ===
function initActiveNav() {
  const path = window.location.pathname;
  document.querySelectorAll('.nav-link').forEach(link => {
    if (link.getAttribute('href') && path.includes(link.getAttribute('href').replace('../', ''))) {
      link.classList.add('active');
    }
  });
}

// === Copy promo code ===
function copyCode(code) {
  navigator.clipboard.writeText(code).then(() => {
    showToast(`✅ Code "${code}" copied!`, 'success');
  });
}

// === Search ===
function handleSearch(e) {
  if (e.key === 'Enter') {
    const q = e.target.value.trim();
    if (q) {
      window.location.href = `pages/products.html?search=${encodeURIComponent(q)}`;
    }
  }
}

// === Product quick view ===
function openQuickView(product) {
  const modal = document.getElementById('quickViewModal');
  if (!modal) return;
  document.getElementById('qv-img').textContent = product.emoji;
  document.getElementById('qv-name').textContent = product.name;
  document.getElementById('qv-price').textContent = '₹' + product.price.toLocaleString();
  document.getElementById('qv-desc').textContent = product.desc;
  modal.classList.add('open');
}

function closeQuickView() {
  document.getElementById('quickViewModal')?.classList.remove('open');
}

// === Smooth scroll for anchor links ===
document.addEventListener('click', (e) => {
  const anchor = e.target.closest('a[href^="#"]');
  if (anchor) {
    e.preventDefault();
    const target = document.querySelector(anchor.getAttribute('href'));
    target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
});
