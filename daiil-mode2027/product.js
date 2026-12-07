const modelDetails = {
  hoodie: { size: true, care: 'Предварительная рекомендация: деликатная стирка при 30 °C. Следуйте инструкции на ярлыке изделия.' },
  overshirt: { name: 'Рубашка-куртка «Переход»', description: 'Тёмная рубашка-куртка свободного кроя.' },
  tee: { size: true, care: 'Предварительная рекомендация: стирка при 30 °C с похожими цветами. Следуйте инструкции на ярлыке изделия.' },
  longsleeve: { name: 'Лонгслив «Первый слой»', description: 'Светлый лонгслив со свободной посадкой.' },
  pants: { size: true, care: 'Предварительная рекомендация: стирка при 30 °C, без отбеливания. Следуйте инструкции на ярлыке изделия.' },
  tote: { care: 'Предварительная рекомендация: локальная чистка влажной тканью.' },
  cap: { name: 'Кепка «Пунктир»', description: 'Чёрная кепка с небольшим логотипом спереди.' },
};

const modelId = new URLSearchParams(location.search).get('id');
const modelFallback = document.querySelector('#product-fallback');

if (Object.hasOwn(modelDetails, modelId)) {
  const detail = modelDetails[modelId];
  const model = {
    image: 'assets/product-' + modelId + '-logo.jpg',
    ...globalThis.DM_CATALOG_UPDATES[modelId],
    ...detail,
  };
  const view = document.querySelector('#product-view');
  const mainPhoto = document.querySelector('#product-gallery-main');
  const choices = document.querySelector('#product-gallery-choices');
  const available = Number(model.price) > 0;
  document.title = model.name + ' — daniil.mode2027';
  view.dataset.productId = modelId;
  view.dataset.cover = model.image;
  view.dataset.price = String(model.price || 0);
  view.dataset.sizeRequired = String(Boolean(model.size));

  view.querySelector('.product-name').textContent = model.name;
  view.querySelector('.product-description').textContent = model.description;
  view.querySelector('.product-page-price').textContent = available ? model.price.toLocaleString('ru-RU') + ' ₽' : 'Скоро в коллекции';
  view.querySelector('.product-page-care').textContent = model.care || 'Состав, размеры и цена появятся перед запуском.';
  view.querySelector('#detail-sizes').hidden = !model.size;
  view.querySelector('#detail-size-guide').hidden = !model.size;
  view.querySelector('.product-detail-add').hidden = !available;

  const angles = [
    { label: 'Спереди', src: model.image },
    { label: 'Сзади под углом', src: 'assets/product-' + modelId + '-angle.jpg' },
  ];
  const buttons = [];

  function showAngle(index) {
    mainPhoto.src = angles[index].src;
    mainPhoto.alt = model.name + ', вид ' + angles[index].label.toLowerCase();
    buttons.forEach((button, position) => button.setAttribute('aria-pressed', String(position === index)));
  }

  angles.forEach((angle, index) => {
    const button = document.createElement('button');
    const preview = document.createElement('img');
    const label = document.createElement('span');
    button.className = 'product-gallery-choice';
    button.type = 'button';
    label.textContent = angle.label;
    preview.src = angle.src;
    preview.alt = '';
    preview.width = 52;
    preview.height = 65;
    button.append(preview, label);
    button.addEventListener('click', () => showAngle(index));
    if (index > 0) preview.addEventListener('error', () => {
      button.hidden = true;
      if (button.getAttribute('aria-pressed') === 'true') showAngle(0);
    }, { once: true });
    buttons.push(button);
    choices.append(button);
  });
  showAngle(0);
  modelFallback.hidden = true;
  view.hidden = false;
} else {
  modelFallback.textContent = 'Такого товара нет в коллекции.';
}
