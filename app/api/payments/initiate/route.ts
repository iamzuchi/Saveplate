import { NextResponse } from "next/server"
import { v4 as uuidv4 } from "uuid"

export async function POST(req: Request) {
  const body = await req.json()
  const { amount, email, name, pickupId } = body

  const tx_ref = `tx-${uuidv4()}`

  const flutterwaveRes = await fetch("https://api.flutterwave.com/v3/payments", {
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
      customer: {
        email,
        name,
      },
      customizations: {
        title: "SavePlate Pickup Payment",
        description: "Payment for food pickup logistics",
      },
    }),
  })

  const data = await flutterwaveRes.json()
  return NextResponse.json(data)
}
