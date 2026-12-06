const cartKey = 'daiil.mode2027.cart';
const form = document.querySelector('#customer-form');
const submit = form.querySelector('button[type="submit"]');
const itemsNode = document.querySelector('#checkout-items');
const totalNode = document.querySelector('#checkout-total');
const hint = document.querySelector('#checkout-hint');
const orderApi = document.querySelector('meta[name="order-api"]').content.trim();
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

if (orderApi) {
  document.querySelector('.form-note').textContent = 'После отправки заявки подтверждение придёт на указанную почту.';
}

function openOrderDraft(customer) {
  const details = cart.map((item) => {
    const name = [item.name, item.size].filter(Boolean).join(' · ');
    return name + ' × ' + item.quantity + ' — ' + formatPrice(item.price * item.quantity);
  });
  const body = [
    'Здравствуйте! Хочу оформить заказ daniil.mode2027.', '', ...details, '',
    'Итого: ' + totalNode.textContent, 'Оплата: не оплачено', '',
    'ФИО: ' + customer.fullName, 'Почта: ' + customer.email,
    'Пункт выдачи: ' + customer.pickupAddress, 'Telegram: ' + customer.telegram,
  ].join('\n');
  const subject = encodeURIComponent('Заказ — daniil.mode2027');
  hint.textContent = 'Проверьте черновик и отправьте письмо в почтовом приложении.';
  window.location.href = 'mailto:' + supportEmail + '?subject=' + subject + '&body=' + encodeURIComponent(body);
}

let lastPayload;
let requestId;

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  if (submit.disabled || !cart.length || !form.reportValidity()) return;

  const customer = Object.fromEntries(new FormData(form));
  if (!orderApi) {
    openOrderDraft(customer);
    return;
  }
  const items = cart.map(({ id, size, quantity }) => ({ id, size, quantity }));
  const payload = JSON.stringify({ customer, items });
  if (payload !== lastPayload) {
    requestId = crypto.randomUUID();
    lastPayload = payload;
  }

  submit.disabled = true;
  form.setAttribute('aria-busy', 'true');
  hint.textContent = 'Отправляем заявку…';

  try {
    const response = await fetch(orderApi, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ requestId, customer, items }),
      signal: AbortSignal.timeout(60000),
    });
    const result = await response.json();
    if (!response.ok || !result.orderId || result.paymentStatus !== 'unpaid') {
      hint.textContent = result.message || 'Не удалось отправить заявку. Попробуйте ещё раз.';
      submit.disabled = false;
      return;
    }

    hint.textContent = 'Заявка ' + result.orderId + ' принята. Подтверждение отправлено на указанную почту.';
    form.reset();
    try {
      if (localStorage.getItem(cartKey) === savedCart) localStorage.removeItem(cartKey);
    } catch {
      // The order was accepted even if the browser blocks storage updates.
    }
  } catch {
    hint.textContent = 'Не удалось подтвердить отправку. Повторите попытку с теми же данными.';
    submit.disabled = false;
  } finally {
    form.removeAttribute('aria-busy');
  }
});
