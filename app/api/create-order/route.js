import Razorpay from 'razorpay';
import { NextResponse } from 'next/server';
import { priceCart } from '../../../lib/pricing';
import { cleanCustomer, toNotes } from '../../../lib/order-notes';

export async function POST(request) {
  try {
    const { cart, customer } = await request.json();

    const priced = priceCart(cart);
    const buyer = cleanCustomer(customer);
    const notes = priced && buyer && toNotes(buyer, priced);
    if (!notes) {
      return NextResponse.json({ error: 'Invalid cart or delivery details' }, { status: 400 });
    }

    const razorpay = new Razorpay({
      key_id: process.env.RAZORPAY_KEY_ID,
      key_secret: process.env.RAZORPAY_KEY_SECRET,
    });

    const order = await razorpay.orders.create({
      amount: priced.total * 100,
      currency: 'INR',
      receipt: `receipt_${Date.now()}`,
      notes,
    });

    return NextResponse.json({ orderId: order.id, amount: order.amount });
  } catch (error) {
    console.error('Razorpay order creation failed:', error);
    return NextResponse.json({ error: 'Order creation failed' }, { status: 500 });
  }
}
