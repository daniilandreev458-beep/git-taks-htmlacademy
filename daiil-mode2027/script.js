const filterButtons = document.querySelectorAll('.category');
const cards = document.querySelectorAll('.product-card');
const catalogGroups = document.querySelectorAll('.catalog-group');
const menuButton = document.querySelector('.menu-toggle');
const bagCount = document.querySelector('.bag-count');
const bagButton = document.querySelector('.bag-button');
const toast = document.querySelector('.toast');
const siteNavigation = document.querySelector('#site-navigation');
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
  const count = readCart().reduce((sum, item) => sum + (Number(item?.quantity) || 0), 0);
  const itemWord = { one: 'товар', few: 'товара', many: 'товаров' }[new Intl.PluralRules('ru').select(count)] || 'товаров';
  bagCount.textContent = String(count);
  bagButton.setAttribute('aria-label', 'Сумка, ' + count + ' ' + itemWord);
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
    filterButtons.forEach((item) => {
      const selected = item === button;
      item.classList.toggle('active', selected);
      item.setAttribute('aria-pressed', String(selected));
    });
    const filter = button.dataset.filter;
    cards.forEach((card) => {
      card.hidden = filter !== 'all' && card.dataset.category !== filter;
    });
    catalogGroups.forEach((group) => {
      group.hidden = !group.querySelector('.product-card:not([hidden])');
    });
  });
});

function setMenuOpen(open) {
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.setAttribute('aria-label', open ? 'Закрыть меню навигации' : 'Открыть меню навигации');
  siteNavigation.classList.toggle('is-open', open);
}

menuButton.addEventListener('click', () => setMenuOpen(menuButton.getAttribute('aria-expanded') !== 'true'));
siteNavigation.addEventListener('click', (event) => {
  if (event.target.closest('a')) setMenuOpen(false);
});
document.addEventListener('click', (event) => {
  if (!event.target.closest('.header-menu')) setMenuOpen(false);
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') {
    setMenuOpen(false);
    menuButton.focus();
  }
});

if (!reduceMotion && 'IntersectionObserver' in window) {
  const sectionEntry = new IntersectionObserver((entries, observer) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('section-enter');
      observer.unobserve(entry.target);
    }
  }, { threshold: 0.15 });

  document.querySelectorAll('.product-card, .story-intro, .story-card, .service-grid article, .support-contact')
    .forEach((element) => sectionEntry.observe(element));
}

document.querySelectorAll('.add-to-bag').forEach((button) => {
  button.addEventListener('click', () => {
    const card = button.closest('[data-product-id]');
    const sizeChoices = card.querySelector('.size-choices:not([hidden])');
    const sizeSelect = card.querySelector('.product-size');
    const size = sizeChoices ? sizeChoices.querySelector('input:checked')?.value : sizeSelect?.value || '';
    const colorSelect = card.querySelector('.product-color');
    const color = colorSelect ? colorSelect.value : '';
    if (card.dataset.sizeRequired === 'true' && !size) {
      if (sizeChoices) {
        sizeChoices.querySelector('.size-choices-hint').hidden = false;
        sizeChoices.scrollIntoView({ block: 'center' });
        sizeChoices.querySelector('input').focus({ preventScroll: true });
      } else {
        sizeSelect?.focus();
        showToast('Сначала выберите размер');
      }
      return;
    }

    const item = {
      id: card.dataset.productId,
      size,
      color,
      name: card.querySelector('h3, h4, .product-name').textContent.trim(),
      description: card.querySelector('.product-meta p, .product-description').textContent.trim(),
      price: Number(card.dataset.price),
      quantity: 1,
      image: card.dataset.cover || card.querySelector('.product-photo').getAttribute('src'),
    };
    const cart = readCart();
    const existing = cart.find((entry) => entry.id === item.id && (entry.size || '') === size && (entry.color || '') === color);
    if (existing) existing.quantity = Number(existing.quantity) + 1;
    else cart.push(item);

    try {
      localStorage.setItem(storageKey, JSON.stringify(cart));
    } catch {
      showToast('Не удалось сохранить сумку в браузере');
      window.dmShowErrorGame?.('Не удалось сохранить сумку в браузере.');
      return;
    }
    updateBagBadge();
    button.classList.add('added');
    const isDetail = button.classList.contains('product-detail-add');
    button.textContent = isDetail ? '✓ В сумке' : '✓';
    showToast(item.name + (size ? ' · ' + size : '') + ' добавлено в сумку');
    window.clearTimeout(button.resetLabelTimer);
    button.resetLabelTimer = window.setTimeout(() => {
      button.classList.remove('added');
      button.textContent = isDetail ? 'Добавить в сумку' : '+';
    }, 1600);
  });
});

window.addEventListener('storage', updateBagBadge);
window.addEventListener('pageshow', updateBagBadge);
updateBagBadge();

const sizeGuide = document.querySelector('#sizes');
if (sizeGuide) {
  const openSizeGuide = () => {
    if (location.hash === '#sizes') sizeGuide.open = true;
  };
  window.addEventListener('hashchange', openSizeGuide);
  openSizeGuide();
}
