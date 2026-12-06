const cartKey = 'daiil.mode2027.cart';
const form = document.querySelector('#customer-form');
const submit = form.querySelector('button[type="submit"]');
const itemsNode = document.querySelector('#checkout-items');
const totalNode = document.querySelector('#checkout-total');
const hint = document.querySelector('#checkout-hint');
const supportEmail = 'daniilmode2027@gmail.com';
const formatPrice = (value) => Number(value).toLocaleString('ru-RU') + ' ₽';

let savedCart;
try {
  savedCart = localStorage.getItem(cartKey);
} catch {
  savedCart = null;
}

let cart = [];
try {
  const parsed = JSON.parse(savedCart || '[]');
  if (Array.isArray(parsed)) {
    cart = globalThis.DM_NORMALIZE_CART(parsed.filter(Boolean)).filter((item) =>
      Object.hasOwn(globalThis.DM_CATALOG_UPDATES, item.id) &&
      Number.isInteger(item.quantity) && item.quantity > 0
    );
  }
} catch {
  cart = [];
}

for (const item of cart) {
  const row = document.createElement('p');
  const label = [item.name, item.size].filter(Boolean).join(' · ');
  row.textContent = label + ' × ' + item.quantity + ' — ' + formatPrice(item.price * item.quantity);
  itemsNode.append(row);
}
totalNode.textContent = formatPrice(cart.reduce((sum, item) => sum + item.price * item.quantity, 0));

if (cart.length === 0) {
  hint.textContent = 'Сумка пуста. Добавьте вещи из каталога.';
} else {
  hint.textContent = 'Проверьте состав заказа и контакты перед отправкой.';
  submit.disabled = false;
}

const actions = document.querySelector('#checkout-actions');
const emailOrder = document.querySelector('#email-order');
const copyOrder = document.querySelector('#copy-order');
let draft = '';

function makeOrderDraft(customer) {
  const details = cart.map((item) => {
    const name = [item.name, item.size].filter(Boolean).join(' · ');
    return name + ' × ' + item.quantity + ' — ' + formatPrice(item.price * item.quantity);
  });
  return [
    'Здравствуйте! Хочу оформить заказ daniil.mode2027.', '', ...details, '',
    'Итого: ' + totalNode.textContent, '',
    'ФИО: ' + customer.fullName, 'Почта: ' + customer.email,
    'Пункт выдачи: ' + customer.pickupAddress, 'Telegram: ' + customer.telegram,
  ].join('\n');
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  if (submit.disabled || !cart.length || !form.reportValidity()) return;

  draft = makeOrderDraft(Object.fromEntries(new FormData(form)));
  const subject = encodeURIComponent('Заказ — daniil.mode2027');
  emailOrder.href = 'mailto:' + supportEmail + '?subject=' + subject + '&body=' + encodeURIComponent(draft);
  actions.hidden = false;
  hint.textContent = 'Кнопка «Отправить заказ по email» откроет черновик. Отправьте его из почтового приложения.';
  actions.scrollIntoView({ block: 'nearest' });
});

form.addEventListener('input', () => {
  if (actions.hidden) return;
  actions.hidden = true;
  emailOrder.removeAttribute('href');
  draft = '';
  hint.textContent = 'Проверьте изменённые данные и снова нажмите «Заказать».';
});

copyOrder.addEventListener('click', async () => {
  if (!draft) return;
  try {
    await navigator.clipboard.writeText(draft);
    hint.textContent = 'Данные заказа скопированы. Отправьте их на ' + supportEmail + '.';
  } catch {
    hint.textContent = 'Не удалось скопировать данные. Используйте кнопку «Отправить заказ по email».';
  }
});
