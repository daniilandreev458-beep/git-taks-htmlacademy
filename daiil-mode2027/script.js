const filterButtons = document.querySelectorAll('.category');
const cards = document.querySelectorAll('.product-card');
const menuButton = document.querySelector('.menu-toggle');
const bagCount = document.querySelector('.bag-count');
const bagButton = document.querySelector('.bag-button');
const toast = document.querySelector('.toast');
const storageKey = 'daiil.mode2027.cart';
let toastTimer;
const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function readCart() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) || '[]');
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

function updateBagBadge() {
  const count = readCart().reduce((sum, item) => sum + Number(item.quantity || 0), 0);
  bagCount.textContent = String(count);
  bagButton.setAttribute('aria-label', 'Открыть сумку в новой вкладке, ' + count + ' товаров');
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add('visible');
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove('visible'), 2400);
}

if (finePointer && !reduceMotion) {
  cards.forEach((card) => {
    card.addEventListener('pointermove', (event) => {
      const bounds = card.getBoundingClientRect();
      const x = (event.clientX - bounds.left) / bounds.width - 0.5;
      const y = (event.clientY - bounds.top) / bounds.height - 0.5;
      card.style.setProperty('--tilt-x', (x * 3).toFixed(2) + 'deg');
      card.style.setProperty('--tilt-y', (-y * 2.4).toFixed(2) + 'deg');
    });
    card.addEventListener('pointerleave', () => {
      card.style.setProperty('--tilt-x', '0deg');
      card.style.setProperty('--tilt-y', '0deg');
    });
  });
}

document.querySelectorAll('.product-photo').forEach((photo) => {
  photo.addEventListener('error', () => {
    photo.hidden = true;
    photo.parentElement.classList.add('photo-unavailable');
  }, { once: true });
});

filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    filterButtons.forEach((item) => item.classList.remove('active'));
    button.classList.add('active');
    const filter = button.dataset.filter;
    cards.forEach((card) => {
      card.hidden = filter !== 'all' && card.dataset.category !== filter;
    });
  });
});

const siteNavigation = document.querySelector('#site-navigation');
menuButton.addEventListener('click', () => {
  const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!isOpen));
  menuButton.setAttribute('aria-label', isOpen ? 'Открыть меню навигации' : 'Закрыть меню навигации');
  siteNavigation.classList.toggle('mobile-open', !isOpen);
});
siteNavigation.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.setAttribute('aria-label', 'Открыть меню навигации');
  siteNavigation.classList.remove('mobile-open');
}));
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Открыть меню навигации');
    siteNavigation.classList.remove('mobile-open');
  }
});

document.querySelectorAll('.add-to-bag').forEach((button) => {
  button.addEventListener('click', () => {
    const card = button.closest('.product-card');
    const sizeSelect = card.querySelector('.product-size');
    const size = sizeSelect ? sizeSelect.value : '';
    const colorSelect = card.querySelector('.product-color');
    const color = colorSelect ? colorSelect.value : '';
    if (card.dataset.sizeRequired === 'true' && !size) {
      sizeSelect.focus();
      showToast('Сначала выберите размер');
      return;
    }

    const item = {
      id: card.dataset.productId,
      size,
      color,
      name: card.querySelector('h3').textContent.trim(),
      description: card.querySelector('.product-meta p').textContent.trim(),
      price: Number(card.dataset.price),
      quantity: 1,
      image: card.querySelector('.product-photo').getAttribute('src'),
    };
    const cart = readCart();
    const existing = cart.find((entry) => entry.id === item.id && (entry.size || '') === size && (entry.color || '') === color);
    if (existing) existing.quantity = Number(existing.quantity) + 1;
    else cart.push(item);

    try {
      localStorage.setItem(storageKey, JSON.stringify(cart));
    } catch {
      showToast('Не удалось сохранить сумку в браузере');
      return;
    }
    updateBagBadge();
    button.classList.add('added');
    button.textContent = '✓';
    showToast(item.name + (size ? ' · ' + size : '') + ' добавлено в сумку');
    window.setTimeout(() => {
      button.classList.remove('added');
      button.textContent = '+';
    }, 1000);
  });
});

window.addEventListener('storage', updateBagBadge);
updateBagBadge();
