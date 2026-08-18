import crypto from 'crypto';
import Razorpay from 'razorpay';
import { Resend } from 'resend';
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

    // 1. Check that all Razorpay values exist
    if (
      !razorpay_order_id ||
      !razorpay_payment_id ||
      !razorpay_signature
    ) {
      return NextResponse.json(
        { verified: false, error: 'Missing payment information' },
        { status: 400 }
      );
    }

    // 2. Verify Razorpay signature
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

    // 3. Connect to Razorpay using SERVER-SIDE credentials
    const razorpay = new Razorpay({
      key_id: process.env.RAZORPAY_KEY_ID,
      key_secret: process.env.RAZORPAY_KEY_SECRET,
    });

    // 4. Fetch the actual order from Razorpay
    const razorpayOrder = await razorpay.orders.fetch(razorpay_order_id);

    // 5. Check the order amount
    const expectedAmount = Math.round(Number(amount) * 100);

    if (razorpayOrder.amount !== expectedAmount) {
      return NextResponse.json(
        { verified: false, error: 'Payment amount mismatch' },
        { status: 400 }
      );
    }

    // 6. Fetch the actual payment from Razorpay
    const payment = await razorpay.payments.fetch(razorpay_payment_id);

    // 7. Make sure the payment belongs to this order
    if (payment.order_id !== razorpay_order_id) {
      return NextResponse.json(
        { verified: false, error: 'Payment does not match order' },
        { status: 400 }
      );
    }

    // 8. Make sure Razorpay says payment is captured
    if (payment.status !== 'captured') {
      return NextResponse.json(
        { verified: false, error: `Payment status: ${payment.status}` },
        { status: 400 }
      );
    }

    // 9. Send order email
    try {
      const isKerala =
        customer.state.trim().toLowerCase() === 'kerala';

      const gstAmount =
        (subtotal * GST_RATE) / (1 + GST_RATE);

      const gstLine = isKerala
        ? `CGST: ₹${(gstAmount / 2).toFixed(2)} + SGST: ₹${(
            gstAmount / 2
          ).toFixed(2)}`
        : `IGST: ₹${gstAmount.toFixed(2)}`;

      const itemsHtml = cart
        .map(
          (item) =>
            `<li>${item.name} (${item.size}) x ${item.qty} — ₹${
              item.price * item.qty
            }</li>`
        )
        .join('');

      await resend.emails.send({
        from: 'orders@vareethco.com',
        to: process.env.NOTIFY_EMAIL,
        subject: `New Vareeth & Co. Order — ₹${amount}`,
        html: `
          <h2>New Order</h2>

          <p><b>Name:</b> ${customer.name}</p>
          <p><b>Phone:</b> ${customer.phone}</p>

          <p>
            <b>Address:</b>
            ${customer.address},
            ${customer.city},
            ${customer.state} -
            ${customer.pincode}
          </p>

          <p><b>Items:</b></p>
          <ul>${itemsHtml}</ul>

          <p><b>Subtotal:</b> ₹${subtotal}</p>
          <p><b>Shipping:</b> ₹${shipping}</p>

          <p>
            <b>Tax (${isKerala ? 'Intra-state' : 'Inter-state'}):</b>
            ${gstLine}
          </p>

          <p><b>Total Paid:</b> ₹${amount}</p>
          <p><b>Payment ID:</b> ${razorpay_payment_id}</p>
          <p><b>Razorpay Order ID:</b> ${razorpay_order_id}</p>
        `,
      });
    } catch (emailError) {
      console.error(
        'Order confirmation email failed:',
        emailError
      );
    }

    // 10. Payment successfully verified
    return NextResponse.json({
      verified: true,
      paymentId: razorpay_payment_id,
    });

  } catch (error) {
    console.error('Payment verification error:', error);

    return NextResponse.json(
      {
        verified: false,
        error: 'Payment verification failed',
      },
      { status: 500 }
    );
  }
}
