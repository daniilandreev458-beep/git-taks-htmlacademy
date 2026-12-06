globalThis.DM_CATALOG_UPDATES = Object.freeze({
  tee: { name: 'Футболка «Контур 01»', description: 'ХЛОПОК · OVERSIZE', price: 4900, image: 'assets/product-tee-logo.jpg' },
  hoodie: { name: 'Худи «После полуночи»', description: 'ФУТЕР · СВОБОДНЫЙ КРОЙ', price: 8900, image: 'assets/product-hoodie-logo.jpg' },
  pants: { name: 'Брюки «Маршрут 01»', description: 'ПЛОТНЫЙ ХЛОПОК · RELAXED', price: 7500, image: 'assets/product-pants-logo.jpg' },
  tote: { name: 'Сумка «Точка А»', description: 'ПЛОТНЫЙ КАНВАС · ONE SIZE', price: 3900, image: 'assets/product-tote-logo.jpg' },
});

globalThis.DM_NORMALIZE_CART = (items) => items.map((item) => {
  const updatedProduct = Object.hasOwn(globalThis.DM_CATALOG_UPDATES, item.id)
    ? globalThis.DM_CATALOG_UPDATES[item.id]
    : null;
  if (!updatedProduct) return item;
  return {
    ...item,
    ...updatedProduct,
    size: item.size || '',
    color: item.color || '',
    quantity: Number(item.quantity),
  };
});
