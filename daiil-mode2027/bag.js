const storageKey = 'daiil.mode2027.cart';
const supportEmail = 'gorinich589@gmail.com';
const bagCount = document.querySelector('#bag-count');
const countLabel = document.querySelector('#bag-count-label');
const itemsContainer = document.querySelector('#bag-items');
const totalLabel = document.querySelector('#bag-total');
const checkoutButton = document.querySelector('#checkout-button');
const clearBagButton = document.querySelector('#clear-bag-button');
const undoNotice = document.querySelector('#bag-undo-notice');
const undoButton = document.querySelector('#undo-bag-button');
const bagHeading = document.querySelector('#bag-heading');
const toast = document.querySelector('.toast');
let cartItems = readCart();
let clearedItems;
let undoTimer;
let undoUntil;

function readCart() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) || '[]');
    return Array.isArray(saved)
      ? window.DM_NORMALIZE_CART(saved)
          .filter((item) => item && item.id && item.name && Number(item.price) > 0 && Number(item.quantity) > 0)
          .map((item) => ({ ...item, price: Number(item.price), quantity: Number(item.quantity), size: item.size || '' }))
      : [];
  } catch {
    window.dmShowErrorGame?.('Не удалось открыть сохранённую сумку.');
    return [];
  }
}

function formatPrice(value) {
  return Number(value).toLocaleString('ru-RU') + ' ₽';
}

function itemWord(value) {
  const mod100 = value % 100;
  const mod10 = value % 10;
  if (mod100 >= 11 && mod100 <= 14) return 'товаров';
  if (mod10 === 1) return 'товар';
  if (mod10 >= 2 && mod10 <= 4) return 'товара';
  return 'товаров';
}

function saveCart(items = cartItems) {
  try {
    localStorage.setItem(storageKey, JSON.stringify(items));
    return true;
  } catch {
    showToast('Не удалось сохранить изменения');
    window.dmShowErrorGame?.('Не удалось сохранить изменения в сумке.');
    return false;
  }
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add('visible');
  window.setTimeout(() => toast.classList.remove('visible'), 2400);
}

function makeButton(text, label, action, className) {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = className;
  button.textContent = text;
  button.setAttribute('aria-label', label);
  button.addEventListener('click', action);
  return button;
}

function changeQuantity(id, size, color, delta) {
  const item = cartItems.find((entry) => entry.id === id && (entry.size || '') === size && (entry.color || '') === color);
  if (!item) return;
  item.quantity += delta;
  if (item.quantity <= 0) removeItem(id, size, color);
  else {
    saveCart();
    renderCart();
  }
}

function removeItem(id, size, color) {
  cartItems = cartItems.filter((entry) => !(entry.id === id && (entry.size || '') === size && (entry.color || '') === color));
  saveCart();
  renderCart();
}

function renderCart() {
  const totalUnits = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  bagCount.textContent = String(totalUnits);
  countLabel.textContent = totalUnits + ' ' + itemWord(totalUnits);
  totalLabel.textContent = formatPrice(totalPrice);
  checkoutButton.disabled = cartItems.length === 0;
  clearBagButton.hidden = cartItems.length === 0;
  itemsContainer.replaceChildren();

  if (cartItems.length === 0) {
    const empty = document.createElement('p');
    empty.className = 'cart-empty';
    empty.textContent = 'Сумка пока пуста. Вернитесь в коллекцию и выберите вещи.';
    itemsContainer.append(empty);
    return;
  }

  cartItems.forEach((item) => {
    const row = document.createElement('article');
    row.className = 'cart-item';

    if (item.image) {
      const image = document.createElement('img');
      image.className = 'cart-item-image';
      image.src = item.image;
      image.alt = '';
      image.loading = 'lazy';
      image.addEventListener('error', () => {
        image.remove();
        row.classList.add('cart-item-no-image');
      }, { once: true });
      row.append(image);
    } else {
      row.classList.add('cart-item-no-image');
    }

    const details = document.createElement('div');
    details.className = 'cart-item-details';
    const name = document.createElement('h3');
    name.textContent = item.name;
    const description = document.createElement('p');
    description.textContent = item.description + (item.size ? ' · РАЗМЕР ' + item.size : ' · ONE SIZE') + (item.color ? ' · ' + item.color.toUpperCase() : '');
    const price = document.createElement('strong');
    price.textContent = formatPrice(item.price);
    details.append(name, description, price);

    const controls = document.createElement('div');
    controls.className = 'cart-item-controls';
    const quantity = document.createElement('div');
    quantity.className = 'quantity-control';
    quantity.append(
      makeButton('−', 'Уменьшить количество', () => changeQuantity(item.id, item.size || '', item.color || '', -1), 'quantity-button'),
      Object.assign(document.createElement('span'), { textContent: String(item.quantity) }),
      makeButton('+', 'Увеличить количество', () => changeQuantity(item.id, item.size || '', item.color || '', 1), 'quantity-button'),
    );
    const lineTotal = document.createElement('strong');
    lineTotal.className = 'cart-line-total';
    lineTotal.textContent = formatPrice(item.price * item.quantity);
    const remove = makeButton('УДАЛИТЬ', 'Удалить ' + item.name + ' из сумки', () => removeItem(item.id, item.size || '', item.color || ''), 'remove-item');
    controls.append(quantity, lineTotal, remove);
    row.append(details, controls);
    itemsContainer.append(row);
  });
}

function closeUndoNotice() {
  window.clearTimeout(undoTimer);
  clearedItems = null;
  if (document.activeElement === undoButton) bagHeading.focus({ preventScroll: true });
  undoNotice.hidden = true;
}

clearBagButton.addEventListener('click', () => {
  const previousCart = readCart();
  if (!previousCart.length || !saveCart([])) return;
  cartItems = [];
  clearedItems = previousCart;
  undoUntil = Date.now() + 8000;
  undoNotice.hidden = false;
  undoButton.focus();
  undoTimer = window.setTimeout(closeUndoNotice, 8000);
  renderCart();
});

undoButton.addEventListener('click', () => {
  if (!clearedItems || Date.now() >= undoUntil) {
    closeUndoNotice();
    return;
  }
  try {
    if (localStorage.getItem(storageKey) !== '[]') {
      closeUndoNotice();
      cartItems = readCart();
      renderCart();
      return;
    }
  } catch {
    showToast('Не удалось проверить сохранённую сумку.');
    window.dmShowErrorGame?.('Не удалось проверить сохранённую сумку.');
    return;
  }
  if (!saveCart(clearedItems)) return;
  cartItems = clearedItems;
  closeUndoNotice();
  renderCart();
  showToast('Товары возвращены в сумку');
});

checkoutButton.addEventListener('click', () => {
  if (cartItems.length === 0) return;
  window.location.href = 'checkout.html';
});

window.addEventListener('storage', (event) => {
  if (event.key === storageKey || event.key === null) {
    closeUndoNotice();
    cartItems = readCart();
    renderCart();
  }
});

renderCart();
