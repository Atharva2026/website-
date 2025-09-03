import { NextResponse } from "next/server";
import Razorpay from "razorpay";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { amount, currency, student } = body;

    if (!amount || !currency || !student) {
      return NextResponse.json(
        { error: "Missing required fields: amount, currency, student" },
        { status: 400 }
      );
    }

    // Initialize Razorpay only once
    const razorpay = new Razorpay({
      key_id: process.env.RAZORPAY_KEY_ID!,
      key_secret: process.env.RAZORPAY_KEY_SECRET!,
    });

    // Prepare order options
    const options = {
      amount: Math.round(amount * 100), // convert INR to paise
      currency,
      receipt: `rcpt_${Date.now()}`,
      notes: { ...student }, // attach student details as notes
    };

    const order = await razorpay.orders.create(options);

    return NextResponse.json({
      orderId: order.id,
      amount: order.amount,
      currency: order.currency,
    });
  } catch (error: any) {
    console.error("Order creation failed:", error);
    return NextResponse.json({ error: error.message || "Order creation failed" }, { status: 500 });
  }
}
