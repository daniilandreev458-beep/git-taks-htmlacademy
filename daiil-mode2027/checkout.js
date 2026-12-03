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
    const variants = [item.size, item.color].filter(Boolean).join(' · ');
    const optionText = variants ? ' · ' + variants : '';
    row.textContent = item.name + optionText + ' × ' + item.quantity + ' — ' + formatPrice(Number(item.price) * Number(item.quantity));
    itemsNode.append(row);
  });
}
totalNode.textContent = formatPrice(total);

form.addEventListener('submit', (event) => {
  event.preventDefault();
  if (!form.reportValidity() || cart.length === 0) return;
  actions.hidden = false;
  hint.textContent = 'Проверьте состав заказа и отправьте письмо. Заказ поступит в поддержку только после отправки письма.';
  actions.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
});

function makeOrderEmail() {
  if (!form.reportValidity()) return;
  const customer = Object.fromEntries(new FormData(form).entries());
  const orderLines = cart.map((item) => item.name + [item.size && 'размер ' + item.size, item.color && 'цвет ' + item.color].filter(Boolean).map((value) => ' (' + value + ')').join('') + ' × ' + item.quantity + ' — ' + formatPrice(Number(item.price) * Number(item.quantity)));
  const body = [
    'Здравствуйте! Хочу оформить заказ daniil.mode2027:', '', ...orderLines, '',
    'Итого: ' + formatPrice(total), '',
    'ФИО: ' + customer.fullName,
    'Почта: ' + customer.email,
    'Пункт выдачи: ' + customer.pickupAddress,
    'Telegram: ' + customer.telegram,
  ].join('\n');
  return body;
}

document.querySelector('#email-order').addEventListener('click', () => {
  const body = makeOrderEmail();
  if (!body) return;
  window.location.href = 'mailto:' + supportEmail + '?subject=' + encodeURIComponent('Заказ — daniil.mode2027') + '&body=' + encodeURIComponent(body);
});

document.querySelector('#copy-order').addEventListener('click', async () => {
  const body = makeOrderEmail();
  if (!body) return;
  try {
    await navigator.clipboard.writeText(body);
    toast.textContent = 'Данные заказа скопированы. Отправьте их на ' + supportEmail;
  } catch {
    const temporary = document.createElement('textarea');
    temporary.value = body;
    temporary.setAttribute('readonly', '');
    temporary.style.position = 'fixed';
    temporary.style.opacity = '0';
    document.body.append(temporary);
    temporary.select();
    const copied = document.execCommand('copy');
    temporary.remove();
    toast.textContent = copied ? 'Данные заказа скопированы. Отправьте их на ' + supportEmail : 'Не удалось скопировать. Отправьте письмо через кнопку выше.';
  }
  toast.classList.add('visible');
  window.setTimeout(() => toast.classList.remove('visible'), 3200);
});

document.querySelector('#pay-button').addEventListener('click', () => {
  toast.textContent = 'Онлайн-оплата не подключена. Деньги не списаны; дождитесь подтверждения поддержки.';
  toast.classList.add('visible');
  window.setTimeout(() => toast.classList.remove('visible'), 3200);
});
