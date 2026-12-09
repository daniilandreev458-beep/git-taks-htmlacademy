const cartKey = 'daiil.mode2027.cart';
const form = document.querySelector('#customer-form');
const submit = form.querySelector('button[type="submit"]');
const itemsNode = document.querySelector('#checkout-items');
const totalNode = document.querySelector('#checkout-total');
const countNode = document.querySelector('#checkout-count');
const summary = document.querySelector('#checkout-summary');
const narrowScreen = window.matchMedia('(max-width: 760px)');
summary.open = !narrowScreen.matches;
narrowScreen.addEventListener('change', (event) => { summary.open = !event.matches; });
const hint = document.querySelector('#checkout-hint');
const supportEmail = 'gorinich589@gmail.com';
const formatPrice = (value) => Number(value).toLocaleString('ru-RU') + ' ₽';
const endpoint = document.querySelector('meta[name="order-api-url"]').content.trim();
const directOrder = endpoint.startsWith('https://');

let savedCart;
try {
  savedCart = localStorage.getItem(cartKey);
} catch {
  savedCart = null;
  window.dmShowErrorGame?.('Не удалось открыть сохранённую сумку.', hint);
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
  window.dmShowErrorGame?.('Не удалось прочитать сохранённую сумку.', hint);
}

for (const item of cart) {
  const row = document.createElement('p');
  const label = [item.name, item.size].filter(Boolean).join(' · ');
  row.textContent = label + ' × ' + item.quantity + ' — ' + formatPrice(item.price * item.quantity);
  itemsNode.append(row);
}
totalNode.textContent = formatPrice(cart.reduce((sum, item) => sum + item.price * item.quantity, 0));
const unitCount = cart.reduce((sum, item) => sum + item.quantity, 0);
const itemWord = { one: 'товар', few: 'товара', many: 'товаров' }[new Intl.PluralRules('ru').select(unitCount)] || 'товаров';
countNode.textContent = unitCount + ' ' + itemWord;

if (cart.length === 0) {
  hint.textContent = 'Сумка пуста. Добавьте вещи из каталога.';
} else {
  submit.disabled = false;
}

const actions = document.querySelector('#checkout-actions');
const draftTitle = document.querySelector('#checkout-draft-title');
const emailOrder = document.querySelector('#email-order');
const copyOrder = document.querySelector('#copy-order');
const copyStatus = document.querySelector('#checkout-copy-status');
const customerFields = form.querySelectorAll('input, textarea');
let draft = '';
let lastPayload;
let requestId;

if (directOrder) {
  form.querySelector('.form-note').textContent = 'Отправим заявку и пришлём подтверждение на указанную почту. Оплата на сайте не списывается.';
}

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

async function sendOrder(customer) {
  const items = cart.map(({ id, size, quantity }) => ({ id, size, quantity }));
  const payload = JSON.stringify({ customer, items });
  if (payload !== lastPayload) {
    requestId = crypto.randomUUID();
    lastPayload = payload;
  }

  submit.disabled = true;
  customerFields.forEach((field) => { field.disabled = true; });
  hint.textContent = 'Отправляем заявку…';

  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ requestId, customer, items }),
      credentials: 'omit',
      redirect: 'error',
      signal: AbortSignal.timeout(60000),
    });
    const result = await response.json().catch(() => null);
    if (!response.ok || result?.orderId !== 'DM-' + requestId.toUpperCase()) {
      throw new Error(result?.message || 'Не удалось подтвердить отправку. Повторите попытку с теми же данными.');
    }

    hint.textContent = 'Заявка отправлена. Подтверждение придёт на почту. Оплата не списана.';
    try {
      // Another tab may have updated the bag while the order was being sent.
      if (localStorage.getItem(cartKey) === savedCart) localStorage.removeItem(cartKey);
    } catch {
      // A storage error does not change the result of a submitted order.
    }
  } catch (error) {
    hint.textContent = error.name === 'TypeError' || error.name === 'TimeoutError'
      ? 'Не удалось связаться с сервером. Повторите попытку с теми же данными.'
      : error.message;
    customerFields.forEach((field) => { field.disabled = false; });
    submit.disabled = false;
    window.dmShowErrorGame?.(hint.textContent, hint);
  }
}

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  if (submit.disabled || !cart.length || !form.reportValidity()) return;

  const customer = Object.fromEntries(new FormData(form));
  if (directOrder) {
    await sendOrder(customer);
    return;
  }

  draft = makeOrderDraft(customer);
  const subject = encodeURIComponent('Заказ — daniil.mode2027');
  emailOrder.href = 'mailto:' + supportEmail + '?subject=' + subject + '&body=' + encodeURIComponent(draft);
  hint.textContent = '';
  copyStatus.textContent = '';
  actions.hidden = false;
  draftTitle.focus({ preventScroll: true });
  actions.scrollIntoView({ block: 'center' });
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
  const copiedDraft = draft;
  try {
    await navigator.clipboard.writeText(copiedDraft);
    if (draft !== copiedDraft) return;
    copyStatus.textContent = 'Заказ скопирован. Отправьте его на ' + supportEmail + '.';
  } catch {
    if (draft !== copiedDraft) return;
    copyStatus.textContent = 'Не удалось скопировать заказ. Нажмите «Открыть письмо».';
    window.dmShowErrorGame?.(copyStatus.textContent, copyStatus);
  }
});
