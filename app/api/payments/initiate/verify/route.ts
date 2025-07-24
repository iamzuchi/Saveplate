import prisma from "@/lib/prisma"
import { NextResponse } from "next/server"


export async function POST(req: Request) {
  const body = await req.json()
  const { txRef, pickupId } = body

  try {
    const verifyRes = await fetch(`https://api.flutterwave.com/v3/transactions/verify_by_reference?tx_ref=${txRef}`, {
      headers: {
        Authorization: `Bearer ${process.env.FLW_SECRET_KEY}`,
      },
    })
    const data = await verifyRes.json()

    if (data.status === "success" && data.data.status === "successful") {
      await prisma.pickup.update({
        where: { id: pickupId },
        data: {
          paymentStatus: "Paid",
        },
      })

      return NextResponse.json({ success: true })
    } else {
      return NextResponse.json({ error: "Payment not successful" }, { status: 400 })
    }
  } catch (err) {
    return NextResponse.json({ error: "Error verifying payment" }, { status: 500 })
  }
}
