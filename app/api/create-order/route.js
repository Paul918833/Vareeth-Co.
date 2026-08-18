import Razorpay from "razorpay";
import { NextResponse } from "next/server";

export async function POST(request) {
  try {
   const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET,
});

    const { amount } = await request.json();

const amountInPaise = Math.round(Number(amount) * 100);

const order = await razorpay.orders.create({
  amount: amountInPaise,
  currency: "INR",
  receipt: `receipt_${Date.now()}`,
});
    
    return NextResponse.json({ orderId: order.id, amount: order.amount });
  } catch (error) {
    console.error("Razorpay order creation failed:", error);
    return NextResponse.json({ error: "Order creation failed" }, { status: 500 });
  }
}
