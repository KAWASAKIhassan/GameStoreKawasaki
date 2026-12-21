export const supportedCurrencies = ['YER', 'USD'];

export function productPrice(product, currency) {
  return product?.prices?.[currency] ?? null;
}

export function formatPrice(amount, currency) {
  if (!Number.isFinite(amount)) return '—';
  const formatted = new Intl.NumberFormat('en-US', {
    minimumFractionDigits: currency === 'USD' ? 2 : 0,
    maximumFractionDigits: currency === 'USD' ? 2 : 0,
  }).format(amount);
  return `${formatted} ${currency}`;
}

export function cartTotal(items, currency) {
  if (!items.length || items.some((item) => !Number.isFinite(productPrice(item, currency)))) return null;
  const total = items.reduce((sum, item) => sum + productPrice(item, currency) * item.quantity, 0);
  return currency === 'USD' ? Math.round(total * 100) / 100 : total;
}
