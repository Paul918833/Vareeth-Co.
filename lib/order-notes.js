// The order details travel inside the Razorpay order ("notes"), written by our
// server when the order is created. Notes allow 15 keys of up to 256 characters.
const FIELDS = ['name', 'email', 'phone', 'address', 'city', 'state', 'pincode'];
const CHUNK = 256;

export function cleanCustomer(customer) {
  const clean = {};
  for (const field of FIELDS) {
    const value = String(customer?.[field] ?? '').trim();
    if (!value || value.length > CHUNK) return null;
    clean[field] = value;
  }
  return clean;
}

export function toNotes(customer, priced) {
  // Prices are stored too, so a later price change cannot alter an old order.
  const cart = JSON.stringify(priced.items.map((i) => [i.productId, i.size, i.qty, i.price]));
  const notes = { ...customer, shipping: String(priced.shipping) };
  for (let n = 0; n * CHUNK < cart.length; n++) {
    notes[`cart${n}`] = cart.slice(n * CHUNK, (n + 1) * CHUNK);
  }
  return Object.keys(notes).length <= 15 ? notes : null;
}

export function fromNotes(notes, productName) {
  try {
    let cart = '';
    for (let n = 0; notes[`cart${n}`]; n++) cart += notes[`cart${n}`];
    const items = JSON.parse(cart).map(([productId, size, qty, price]) => ({
      productId, name: productName(productId), size, price, qty,
    }));
    const subtotal = items.reduce((sum, i) => sum + i.price * i.qty, 0);
    const shipping = Number(notes.shipping);
    const customer = cleanCustomer(notes);
    if (!customer || !items.length) return null;
    return { customer, items, subtotal, shipping, total: subtotal + shipping };
  } catch {
    return null;
  }
}
