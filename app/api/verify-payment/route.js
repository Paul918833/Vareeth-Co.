import Razorpay from 'razorpay';
import { NextResponse } from 'next/server';
import { recordOrder } from '../../../lib/record-order';
import { signatureMatches } from '../../../lib/signature';

const fail = (error, status = 400) => NextResponse.json({ verified: false, error }, { status });

export async function POST(request) {
  try {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = await request.json();

    if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
      return fail('Missing payment information');
    }

    if (!signatureMatches(`${razorpay_order_id}|${razorpay_payment_id}`, razorpay_signature, process.env.RAZORPAY_KEY_SECRET)) {
      return fail('Invalid payment signature');
    }

    const razorpay = new Razorpay({
      key_id: process.env.RAZORPAY_KEY_ID,
      key_secret: process.env.RAZORPAY_KEY_SECRET,
    });

    const order = await razorpay.orders.fetch(razorpay_order_id);
    const payment = await razorpay.payments.fetch(razorpay_payment_id);

    if (payment.order_id !== razorpay_order_id) return fail('Payment does not match order');
    if (payment.amount !== order.amount) return fail('Payment amount mismatch');
    if (payment.status !== 'captured') return fail(`Payment status: ${payment.status}`);

    const result = await recordOrder(order, razorpay_payment_id);
    if (!result.ok) return fail('Payment received but the order could not be recorded', 500);

    return NextResponse.json({
      verified: true,
      paymentId: razorpay_payment_id,
      customerEmailed: result.customerEmailed,
    });
  } catch (error) {
    console.error('Payment verification error:', error);
    return fail('Payment verification failed', 500);
  }
}
