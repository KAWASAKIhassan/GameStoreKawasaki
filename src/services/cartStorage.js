const STORAGE_KEY = 'gsk-cart-v1';
const MAX_QUANTITY = 99;

export function readCart(availableProductIds = null) {
  try {
    const saved = JSON.parse(window.localStorage.getItem(STORAGE_KEY) || '[]');
    if (!Array.isArray(saved)) return [];
    const available = availableProductIds ? new Set(availableProductIds) : null;
    return saved
      .filter((item) => typeof item.productId === 'string' && (!available || available.has(item.productId)) && Number.isInteger(item.quantity) && item.quantity > 0)
      .map((item) => ({ productId: item.productId, quantity: Math.min(item.quantity, MAX_QUANTITY) }));
  } catch {
    return [];
  }
}

export function writeCart(cart) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
  } catch {
    // Keep the in-memory cart usable when browser storage is disabled or full.
  }
}

export { MAX_QUANTITY };
