const cartKey = 'daiil.mode2027.cart';
const supportEmail = 'daiilandreev2927@gmail.com';
const form = document.querySelector('#customer-form');
const itemsNode = document.querySelector('#checkout-items');
const totalNode = document.querySelector('#checkout-total');
const actions = document.querySelector('#checkout-actions');
const hint = document.querySelector('#checkout-hint');
const toast = document.querySelector('.toast');
let cart = [];

try {
  const parsed = JSON.parse(localStorage.getItem(cartKey) || '[]');
  cart = Array.isArray(parsed) ? parsed.filter((item) => item && item.name && Number(item.quantity) > 0) : [];
} catch { cart = []; }

const formatPrice = (value) => Number(value).toLocaleString('ru-RU') + ' ₽';
const total = cart.reduce((sum, item) => sum + Number(item.price) * Number(item.quantity), 0);

if (cart.length === 0) {
  itemsNode.textContent = 'Сумка пуста. Вернитесь в каталог и добавьте товары.';
  form.querySelector('button[type="submit"]').disabled = true;
  hint.innerHTML = 'Нет товаров в заказе. <a href="index.html#collection">Перейти в каталог</a>.';
} else {
  cart.forEach((item) => {
    const row = document.createElement('p');
    const size = item.size ? ' · ' + item.size : '';
    row.textContent = item.name + size + ' × ' + item.quantity + ' — ' + formatPrice(Number(item.price) * Number(item.quantity));
    itemsNode.append(row);
  });
}
totalNode.textContent = formatPrice(total);

form.addEventListener('submit', (event) => {
  event.preventDefault();
  if (!form.reportValidity() || cart.length === 0) return;
  const customer = Object.fromEntries(new FormData(form).entries());
  actions.hidden = false;
  hint.textContent = 'Данные заполнены. Выберите отправку заказа по email или ознакомьтесь с информацией об оплате.';
  actions.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
});

document.querySelector('#email-order').addEventListener('click', () => {
  if (!form.reportValidity()) return;
  const customer = Object.fromEntries(new FormData(form).entries());
  const orderLines = cart.map((item) => item.name + (item.size ? ' (размер ' + item.size + ')' : '') + ' × ' + item.quantity + ' — ' + formatPrice(Number(item.price) * Number(item.quantity)));
  const body = [
    'Здравствуйте! Хочу оформить заказ daniil.mode2027:', '', ...orderLines, '',
    'Итого: ' + formatPrice(total), '',
    'ФИО: ' + customer.fullName,
    'Почта: ' + customer.email,
    'Пункт выдачи: ' + customer.pickupAddress,
    'Telegram: ' + customer.telegram,
  ].join('\n');
  window.location.href = 'mailto:' + supportEmail + '?subject=' + encodeURIComponent('Заказ — daniil.mode2027') + '&body=' + encodeURIComponent(body);
});

document.querySelector('#pay-button').addEventListener('click', () => {
  toast.textContent = 'Онлайн-оплата пока не подключена. Деньги не списаны.';
  toast.classList.add('visible');
  window.setTimeout(() => toast.classList.remove('visible'), 3200);
});
