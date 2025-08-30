// app/api/payments/initiate/route.ts
import { NextRequest, NextResponse } from "next/server";
import { v4 as uuidv4 } from "uuid";

export async function POST(req: NextRequest) {
  try {
    const { amount, email, name, pickupId } = await req.json();

    if (!amount || !email || !name || !pickupId) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const tx_ref = `tx-${uuidv4()}`;

    const flutterwaveRes = await fetch("https://api.flutterwave.com/v3/charges?tx_ref=" + tx_ref, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${process.env.FLUTTERWAVE_SECRET_KEY}`,
      },
      body: JSON.stringify({
        tx_ref,
        amount,
        currency: "NGN",
        redirect_url: `${process.env.NEXT_PUBLIC_BASE_URL}/dashboard/payment/callback?pickupId=${pickupId}`,
        customer: { email, name },
        customizations: {
          title: "SavePlate Pickup Payment",
          description: "Payment for food pickup logistics",
        },
      }),
    });

    const data = await flutterwaveRes.json();

    if (!flutterwaveRes.ok) {
      return NextResponse.json({ error: data.message || "Failed to initiate payment" }, { status: 500 });
    }

    return NextResponse.json(data);
  } catch (err) {
    console.error("Payment initiation error:", err);
    return NextResponse.json({ error: "Failed to initiate payment" }, { status: 500 });
  }
}
