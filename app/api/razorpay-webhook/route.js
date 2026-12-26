// Razorpay calls this when an order is paid, even if the buyer closed the page.
import { NextResponse } from 'next/server';
import { recordOrder } from '../../../lib/record-order';
import { signatureMatches } from '../../../lib/signature';

export async function POST(request) {
  const secret = process.env.RAZORPAY_WEBHOOK_SECRET;
  if (!secret) return NextResponse.json({ error: 'Webhook not configured' }, { status: 503 });

  const body = await request.text();
  if (!signatureMatches(body, request.headers.get('x-razorpay-signature'), secret)) {
    return NextResponse.json({ error: 'Invalid signature' }, { status: 400 });
  }

  const event = JSON.parse(body);
  if (event.event !== 'order.paid') return NextResponse.json({ ignored: true });

  const order = event.payload.order.entity;
  // Payments not created by the shop's checkout carry no cart.
  if (!order.notes?.cart0) return NextResponse.json({ ignored: true });

  const result = await recordOrder(order, event.payload.payment.entity.id);
  // A non-200 answer makes Razorpay try again later.
  return NextResponse.json(result, { status: result.ok ? 200 : 500 });
}
