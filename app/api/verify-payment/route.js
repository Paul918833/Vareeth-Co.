import crypto from 'crypto';
import { Resend } from 'resend';
import { NextResponse } from 'next/server';

const resend = new Resend(process.env.RESEND_API_KEY);
const GST_RATE = 0.08; // confirm actual applicable rate for your HSN with your GST filer

export async function POST(request) {
  const { razorpay_order_id, razorpay_payment_id, razorpay_signature, customer, cart, subtotal, shipping, amount } = await request.json();

  const expectedSignature = crypto
    .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET)
    .update(`${razorpay_order_id}|${razorpay_payment_id}`)
    .digest('hex');

  if (expectedSignature !== razorpay_signature) {
    return NextResponse.json({ verified: false }, { status: 400 });
  }

  // Signature is valid — payment is confirmed. Everything below is best-effort.
  try {
    const isKerala = customer.state.trim().toLowerCase() === 'kerala';
    const gstAmount = (subtotal * GST_RATE) / (1 + GST_RATE);
    const gstLine = isKerala
      ? `CGST: ₹${(gstAmount / 2).toFixed(2)} + SGST: ₹${(gstAmount / 2).toFixed(2)}`
      : `IGST: ₹${gstAmount.toFixed(2)}`;
    const itemsHtml = cart.map((item) => `<li>${item.name} x ${item.qty} — ₹${item.price * item.qty}</li>`).join('');

    await resend.emails.send({
      from: 'orders@vareethco.com',
      to: process.env.NOTIFY_EMAIL,
      subject: `New Vareeth & Co. Order — ₹${amount}`,
      html: `
        <h2>New Order</h2>
        <p><b>Name:</b> ${customer.name}</p>
        <p><b>Phone:</b> ${customer.phone}</p>
        <p><b>Address:</b> ${customer.address}, ${customer.city}, ${customer.state} - ${customer.pincode}</p>
        <p><b>Items:</b></p>
        <ul>${itemsHtml}</ul>
        <p><b>Subtotal:</b> ₹${subtotal}</p>
        <p><b>Shipping:</b> ₹${shipping}</p>
        <p><b>Tax (${isKerala ? 'Intra-state' : 'Inter-state'}):</b> ${gstLine}</p>
        <p><b>Total Paid:</b> ₹${amount}</p>
        <p><b>Payment ID:</b> ${razorpay_payment_id}</p>
      `,
    });
  } catch (emailError) {
    // Log it, but don't fail the response — the customer already paid successfully.
    console.error('Order confirmation email failed to send:', emailError);
  }

  return NextResponse.json({ verified: true });
}
