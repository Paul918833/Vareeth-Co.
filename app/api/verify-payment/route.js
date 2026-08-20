import crypto from 'crypto';
import Razorpay from 'razorpay';
import { Resend } from 'resend';
import { createClient } from '@supabase/supabase-js';
import { NextResponse } from 'next/server';

const resend = new Resend(process.env.RESEND_API_KEY);

const GST_RATE = 0.08;

export async function POST(request) {
  try {
    const {
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
      customer,
      cart,
      subtotal,
      shipping,
      amount,
    } = await request.json();

    if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
      return NextResponse.json(
        { verified: false, error: 'Missing payment information' },
        { status: 400 }
      );
    }

    const expectedSignature = crypto
      .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET)
      .update(`${razorpay_order_id}|${razorpay_payment_id}`)
      .digest('hex');

    if (
      !crypto.timingSafeEqual(
        Buffer.from(expectedSignature),
        Buffer.from(razorpay_signature)
      )
    ) {
      return NextResponse.json(
        { verified: false, error: 'Invalid payment signature' },
        { status: 400 }
      );
    }

    const razorpay = new Razorpay({
      key_id: process.env.RAZORPAY_KEY_ID,
      key_secret: process.env.RAZORPAY_KEY_SECRET,
    });

    const razorpayOrder = await razorpay.orders.fetch(razorpay_order_id);
    const expectedAmount = Math.round(Number(amount) * 100);

    if (razorpayOrder.amount !== expectedAmount) {
      return NextResponse.json(
        { verified: false, error: 'Payment amount mismatch' },
        { status: 400 }
      );
    }

    const payment = await razorpay.payments.fetch(razorpay_payment_id);

    if (payment.order_id !== razorpay_order_id) {
      return NextResponse.json(
        { verified: false, error: 'Payment does not match order' },
        { status: 400 }
      );
    }

    if (payment.status !== 'captured') {
      return NextResponse.json(
        { verified: false, error: `Payment status: ${payment.status}` },
        { status: 400 }
      );
    }

    // Save the order to Supabase
    try {
      const supabase = createClient(
        process.env.SUPABASE_URL,
        process.env.SUPABASE_SERVICE_ROLE_KEY
      );

      await supabase.from('orders').insert({
        customer_name: customer.name,
        customer_email: customer.email,
        customer_phone: customer.phone,
        customer_address: customer.address,
        customer_city: customer.city,
        customer_state: customer.state,
        customer_pincode: customer.pincode,
        items: cart,
        subtotal: subtotal,
        shipping: shipping,
        total_amount: amount,
        razorpay_payment_id: razorpay_payment_id,
        razorpay_order_id: razorpay_order_id,
      });
    } catch (dbError) {
      console.error('Failed to save order to database:', dbError);
    }

    const isKerala = customer.state.trim().toLowerCase() === 'kerala';
    const gstAmount = (subtotal * GST_RATE) / (1 + GST_RATE);
    const gstLine = isKerala
      ? `CGST: ₹${(gstAmount / 2).toFixed(2)} + SGST: ₹${(gstAmount / 2).toFixed(2)}`
      : `IGST: ₹${gstAmount.toFixed(2)}`;
    const itemsHtml = cart
      .map(
        (item) =>
          `<li>${item.name} (${item.size}) x ${item.qty} — ₹${item.price * item.qty}</li>`
      )
      .join('');

    // Send order email to you
    try {
      await resend.emails.send({
        from: 'orders@vareethco.com',
        to: process.env.NOTIFY_EMAIL,
        subject: `New Vareeth & Co. Order — ₹${amount}`,
        html: `
          <h2>New Order</h2>
          <p><b>Name:</b> ${customer.name}</p>
          <p><b>Email:</b> ${customer.email}</p>
          <p><b>Phone:</b> ${customer.phone}</p>
          <p><b>Address:</b> ${customer.address}, ${customer.city}, ${customer.state} - ${customer.pincode}</p>
          <p><b>Items:</b></p>
          <ul>${itemsHtml}</ul>
          <p><b>Subtotal:</b> ₹${subtotal}</p>
          <p><b>Shipping:</b> ₹${shipping}</p>
          <p><b>Tax (${isKerala ? 'Intra-state' : 'Inter-state'}):</b> ${gstLine}</p>
          <p><b>Total Paid:</b> ₹${amount}</p>
          <p><b>Payment ID:</b> ${razorpay_payment_id}</p>
          <p><b>Razorpay Order ID:</b> ${razorpay_order_id}</p>
        `,
      });
    } catch (emailError) {
      console.error('Order confirmation email to shop owner failed:', emailError);
    }

    // Send confirmation email to the customer
    try {
      await resend.emails.send({
        from: 'orders@vareethco.com',
        to: customer.email,
        subject: `Thank you for your order, ${customer.name}!`,
        html: `
          <h2>Thank you for your order!</h2>
          <p>Hi ${customer.name},</p>
          <p>We've received your order and are getting it ready. Here's a summary:</p>
          <p><b>Items:</b></p>
          <ul>${itemsHtml}</ul>
          <p><b>Subtotal:</b> ₹${subtotal}</p>
          <p><b>Shipping:</b> ₹${shipping}</p>
          <p><b>Total Paid:</b> ₹${amount}</p>
          <p><b>Delivery Address:</b> ${customer.address}, ${customer.city}, ${customer.state} - ${customer.pincode}</p>
          <p>We'll reach out on ${customer.phone} to confirm delivery details.</p>
          <p>Payment ID: ${razorpay_payment_id}</p>
          <p>Thanks for shopping with Vareeth & Co.!</p>
        `,
      });
    } catch (emailError) {
      console.error('Order confirmation email to customer failed:', emailError);
    }

    return NextResponse.json({
      verified: true,
      paymentId: razorpay_payment_id,
    });
  } catch (error) {
    console.error('Payment verification error:', error);
    return NextResponse.json(
      { verified: false, error: 'Payment verification failed' },
      { status: 500 }
    );
  }
}
