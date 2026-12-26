// Saves a paid order and sends the emails. Used by both the checkout page's
// verification call and the Razorpay webhook, so it must be safe to run twice.
import { Resend } from 'resend';
import { createClient } from '@supabase/supabase-js';
import { productPageData } from '../app/shop/product-data';
import { fromNotes } from './order-notes';

const GST_RATE = 0.08;

const escapeHtml = (value) =>
  String(value).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

const productName = (id) => productPageData.find((p) => p.id === id)?.name ?? id;

async function sendEmail(message) {
  try {
    const resend = new Resend(process.env.RESEND_API_KEY);
    // Resend reports most failures in `error` instead of throwing.
    const { error } = await resend.emails.send({ from: 'orders@vareethco.com', ...message });
    if (error) throw error;
    return true;
  } catch (error) {
    console.error(`Email "${message.subject}" failed:`, error);
    return false;
  }
}

// Returns { ok, saved, customerEmailed }. ok is false only if the order
// reached neither the database nor the shop owner.
export async function recordOrder(razorpayOrder, paymentId) {
  const order = fromNotes(razorpayOrder.notes ?? {}, productName);
  if (!order || Math.round(order.total * 100) !== razorpayOrder.amount) {
    console.error('Order details missing or do not match amount:', razorpayOrder.id);
    return { ok: false, saved: false, customerEmailed: false };
  }
  const { customer, items, subtotal, shipping, total } = order;

  let saved = false;
  try {
    const supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY);

    const existing = await supabase.from('orders').select('id').eq('razorpay_payment_id', paymentId).limit(1);
    if (existing.data?.length) return { ok: true, saved: true, customerEmailed: true };

    const { error } = await supabase.from('orders').insert({
      customer_name: customer.name,
      customer_email: customer.email,
      customer_phone: customer.phone,
      customer_address: customer.address,
      customer_city: customer.city,
      customer_state: customer.state,
      customer_pincode: customer.pincode,
      items,
      subtotal,
      shipping,
      total_amount: total,
      razorpay_payment_id: paymentId,
      razorpay_order_id: razorpayOrder.id,
    });
    // 23505 = the other caller saved it first (needs the unique index).
    if (error?.code === '23505') return { ok: true, saved: true, customerEmailed: true };
    if (error) throw error;
    saved = true;
  } catch (dbError) {
    console.error('Failed to save order to database:', dbError);
  }

  const gstAmount = (subtotal * GST_RATE) / (1 + GST_RATE);
  const isKerala = customer.state.toLowerCase() === 'kerala';
  const gstLine = isKerala
    ? `CGST: ₹${(gstAmount / 2).toFixed(2)} + SGST: ₹${(gstAmount / 2).toFixed(2)}`
    : `IGST: ₹${gstAmount.toFixed(2)}`;

  const c = Object.fromEntries(Object.entries(customer).map(([k, v]) => [k, escapeHtml(v)]));
  const itemsHtml = items
    .map((i) => `<li>${escapeHtml(i.name)} (${escapeHtml(i.size)}) x ${i.qty} — ₹${i.price * i.qty}</li>`)
    .join('');
  const address = `${c.address}, ${c.city}, ${c.state} - ${c.pincode}`;

  const ownerEmailed = await sendEmail({
    to: process.env.NOTIFY_EMAIL,
    subject: `${saved ? '' : 'NOT SAVED TO ADMIN - '}New Vareeth & Co. Order — ₹${total}`,
    html: `
      <h2>New Order</h2>
      ${saved ? '' : '<p><b>Warning: this order could not be saved, so it will not appear on the admin page. Keep this email.</b></p>'}
      <p><b>Name:</b> ${c.name}</p>
      <p><b>Email:</b> ${c.email}</p>
      <p><b>Phone:</b> ${c.phone}</p>
      <p><b>Address:</b> ${address}</p>
      <p><b>Items:</b></p>
      <ul>${itemsHtml}</ul>
      <p><b>Subtotal:</b> ₹${subtotal}</p>
      <p><b>Shipping:</b> ₹${shipping}</p>
      <p><b>Tax (${isKerala ? 'Intra-state' : 'Inter-state'}):</b> ${gstLine}</p>
      <p><b>Total Paid:</b> ₹${total}</p>
      <p><b>Payment ID:</b> ${escapeHtml(paymentId)}</p>
      <p><b>Razorpay Order ID:</b> ${escapeHtml(razorpayOrder.id)}</p>
    `,
  });

  const customerEmailed = await sendEmail({
    to: customer.email,
    subject: `Thank you for your order, ${customer.name}!`,
    html: `
      <h2>Thank you for your order!</h2>
      <p>Hi ${c.name},</p>
      <p>We've received your order and are getting it ready. Here's a summary:</p>
      <p><b>Items:</b></p>
      <ul>${itemsHtml}</ul>
      <p><b>Subtotal:</b> ₹${subtotal}</p>
      <p><b>Shipping:</b> ₹${shipping}</p>
      <p><b>Total Paid:</b> ₹${total}</p>
      <p><b>Delivery Address:</b> ${address}</p>
      <p>We'll reach out on ${c.phone} to confirm delivery details.</p>
      <p>Payment ID: ${escapeHtml(paymentId)}</p>
      <p>Thanks for shopping with Vareeth & Co.!</p>
    `,
  });

  return { ok: saved || ownerEmailed, saved, customerEmailed };
}
