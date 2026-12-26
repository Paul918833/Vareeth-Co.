// Server and browser both price carts from here. The server never trusts
// an amount or price sent by the browser.
import { productPageData } from '../app/shop/product-data';

export const SHIPPING_CHARGE = 50;
export const FREE_SHIPPING_MIN = 500;
const MAX_QTY = 100;

export function shippingFor(subtotal) {
  return subtotal > 0 && subtotal < FREE_SHIPPING_MIN ? SHIPPING_CHARGE : 0;
}

// Takes [{ productId, size, qty }] and returns priced items and totals, or null if invalid.
export function priceCart(cart) {
  if (!Array.isArray(cart) || cart.length === 0 || cart.length > 50) return null;

  const items = [];
  const seen = new Set();
  for (const line of cart) {
    const product = productPageData.find((p) => p.id === line?.productId);
    const variant = product?.variants.find((v) => v.size === line.size);
    const qty = line?.qty;
    if (!variant || !Number.isInteger(qty) || qty < 1 || qty > MAX_QTY) return null;

    const key = `${product.id}__${variant.size}`;
    if (seen.has(key)) return null;
    seen.add(key);

    items.push({ productId: product.id, name: product.name, size: variant.size, price: variant.price, qty });
  }

  const subtotal = items.reduce((sum, i) => sum + i.price * i.qty, 0);
  const shipping = shippingFor(subtotal);
  return { items, subtotal, shipping, total: subtotal + shipping };
}
