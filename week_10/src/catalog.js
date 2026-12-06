export function calculateSubtotal(items) {
  return items.reduce((sum, item) => sum + item.price * item.qty, 0);
}

export function calculateDiscount(subtotal, rate) {
  return subtotal >= 50000 ? subtotal * rate : 0;
}

export function calculateTotal(items, rate = 0.10) {
  const subtotal = calculateSubtotal(items);
  return subtotal - calculateDiscount(subtotal, rate);
}

export function getLowStock(items, threshold = 5) {
  return items.filter((item) => item.stock < threshold);
}

export function getInventoryValue(items) {
  return items.reduce((sum, item) => sum + item.price * item.stock, 0);
}

export function findFirstOutOfStock(items) {
  for (const item of items) {
    if (item.stock === 0) return item;
  }
  return null;
}

export function getByCategory(items, category) {
  return items.filter((item) => item.category === category);
}
