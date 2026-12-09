const modelDetails = {
  hoodie: { size: true, sizeButtons: true, mobilePurchaseBar: true, care: 'Предварительная рекомендация: деликатная стирка при 30 °C. Следуйте инструкции на ярлыке изделия.' },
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
  const gallery = view.querySelector('.product-gallery');
  const track = gallery.querySelector('#product-gallery-track');
  const previous = gallery.querySelector('.product-gallery-prev');
  const next = gallery.querySelector('.product-gallery-next');
  const positionLabel = gallery.querySelector('.product-gallery-position');
  const available = Number(model.price) > 0;
  const price = available ? model.price.toLocaleString('ru-RU') + ' ₽' : 'Скоро в коллекции';
  document.title = model.name + ' — daniil.mode2027';
  view.dataset.productId = modelId;
  view.dataset.cover = model.image;
  view.dataset.price = String(model.price || 0);
  view.dataset.sizeRequired = String(Boolean(model.size));

  view.querySelector('.product-name').textContent = model.name;
  view.querySelector('.product-description').textContent = model.description;
  view.querySelector('.product-page-price').textContent = price;
  view.querySelector('.product-page-care').textContent = model.care || 'Состав, размеры и цена появятся перед запуском.';
  const sizeGuide = view.querySelector('#detail-size-guide');
  const purchase = view.querySelector('.product-purchase');
  view.querySelector('#detail-sizes').hidden = !model.size || model.sizeButtons === true;
  sizeGuide.hidden = !model.size;
  purchase.hidden = !available;
  if (available && model.mobilePurchaseBar) {
    document.body.classList.add('has-mobile-purchase-bar');
    purchase.querySelector('.product-purchase-price').textContent = price;
  }
  if (model.sizeButtons) {
    const sizes = view.querySelector('.size-choices');
    const hint = sizes.querySelector('.size-choices-hint');
    sizes.hidden = false;
    purchase.before(sizeGuide);
    sizes.addEventListener('change', () => { hint.hidden = true; });
  }

  const angles = [
    { label: 'Спереди', src: model.image },
    { label: 'Сзади под углом', src: 'assets/product-' + modelId + '-angle.jpg' },
  ];
  function currentPhoto() {
    return Math.min(track.children.length - 1, Math.round(track.scrollLeft / (track.clientWidth || 1)));
  }

  function updateGallery() {
    const count = track.children.length;
    previous.hidden = next.hidden = positionLabel.hidden = count < 2;
    track.tabIndex = count > 1 ? 0 : -1;
    const label = (currentPhoto() + 1) + ' / ' + count;
    if (positionLabel.textContent !== label) positionLabel.textContent = label;
  }

  function movePhoto(direction) {
    const count = track.children.length;
    const target = (currentPhoto() + direction + count) % count;
    track.scrollTo({ left: target * track.clientWidth });
  }

  angles.forEach((angle) => {
    const photo = document.createElement('img');
    photo.alt = model.name + ', вид ' + angle.label.toLowerCase();
    photo.width = 1122;
    photo.height = 1402;
    photo.draggable = false;
    photo.addEventListener('error', () => {
      photo.remove();
      updateGallery();
    }, { once: true });
    photo.src = angle.src;
    track.append(photo);
  });
  previous.addEventListener('click', () => movePhoto(-1));
  next.addEventListener('click', () => movePhoto(1));
  track.addEventListener('scroll', updateGallery, { passive: true });
  gallery.addEventListener('keydown', (event) => {
    if (track.children.length < 2 || !['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
    event.preventDefault();
    movePhoto(event.key === 'ArrowLeft' ? -1 : 1);
  });
  modelFallback.hidden = true;
  view.hidden = false;
  updateGallery();
} else {
  modelFallback.textContent = 'Такого товара нет в коллекции.';
  window.dmShowErrorGame?.(modelFallback.textContent, modelFallback);
}
