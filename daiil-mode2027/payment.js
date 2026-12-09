const cartKey = 'daiil.mode2027.cart';
const itemsNode = document.querySelector('#payment-items');
const totalNode = document.querySelector('#payment-total');
let cart = [];

try {
  const parsed = JSON.parse(localStorage.getItem(cartKey) || '[]');
  cart = Array.isArray(parsed) ? window.DM_NORMALIZE_CART(parsed).filter((item) => item && item.name && Number(item.quantity) > 0) : [];
} catch {
  window.dmShowErrorGame?.('Не удалось прочитать сохранённую сумку.');
}

const formatPrice = (value) => Number(value).toLocaleString('ru-RU') + ' ₽';
let total = 0;
if (cart.length === 0) {
  itemsNode.textContent = 'Сумка пуста. Вернитесь в каталог и выберите товары.';
} else {
  cart.forEach((item) => {
    const row = document.createElement('p');
    const variants = [item.size, item.color].filter(Boolean).join(' · ');
    const lineTotal = Number(item.price) * Number(item.quantity);
    total += lineTotal;
    row.textContent = item.name + (variants ? ' · ' + variants : '') + ' × ' + item.quantity + ' — ' + formatPrice(lineTotal);
    itemsNode.append(row);
  });
}
totalNode.textContent = formatPrice(total);
