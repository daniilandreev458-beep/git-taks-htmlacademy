const cartKey = 'daiil.mode2027.cart';
const itemsNode = document.querySelector('#payment-items');
const totalNode = document.querySelector('#payment-total');
const confirmation = document.querySelector('#payment-confirmation');
const orderId = location.hash.slice(1);
let order;

if (orderId) {
  try {
    order = JSON.parse(sessionStorage.getItem('daiil.mode2027.order'));
  } catch {
    // The saved summary is optional when storage is unavailable.
  }
}

const formatPrice = (value) => Number(value).toLocaleString('ru-RU') + ' ₽';

if (orderId && order?.orderId === orderId && order.orderStatus === 'received' &&
    order.paymentStatus === 'unpaid' && Number.isSafeInteger(order.total) &&
    Array.isArray(order.lines) && order.lines.every((line) => typeof line === 'string')) {
  confirmation.textContent = 'Заявка ' + order.orderId + ' принята. Статус оплаты — не оплачено.';
  confirmation.hidden = false;
  for (const line of order.lines) {
    const row = document.createElement('p');
    row.textContent = line;
    itemsNode.append(row);
  }
  totalNode.textContent = formatPrice(order.total);
} else if (orderId) {
  itemsNode.textContent = 'Не удалось открыть состав заявки. Если вы оформили заказ, проверьте письмо с подтверждением.';
  totalNode.textContent = '—';
} else {
  let cart = [];
  try {
    const parsed = JSON.parse(localStorage.getItem(cartKey) || '[]');
    cart = Array.isArray(parsed) ? window.DM_NORMALIZE_CART(parsed).filter((item) => item && item.name && Number(item.quantity) > 0) : [];
  } catch {
    window.dmShowErrorGame?.('Не удалось прочитать сохранённую сумку.');
  }

  let total = 0;
  if (cart.length === 0) {
    itemsNode.textContent = 'Сумка пуста. Вернитесь в каталог и выберите товары.';
  }
  for (const item of cart) {
    const row = document.createElement('p');
    const variants = [item.size, item.color].filter(Boolean).join(' · ');
    const lineTotal = Number(item.price) * Number(item.quantity);
    total += lineTotal;
    row.textContent = item.name + (variants ? ' · ' + variants : '') + ' × ' + item.quantity + ' — ' + formatPrice(lineTotal);
    itemsNode.append(row);
  }
  totalNode.textContent = formatPrice(total);
}
