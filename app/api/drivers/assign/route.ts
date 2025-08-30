import { NextResponse } from "next/server"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { assignDriverToPickup } from "@/lib/driverActions"

export async function POST(req: Request) {
  const session = await getServerSession(authOptions)

  if (!session || session.user.role !== "DRIVER") {
    return NextResponse.json({ success: false, message: "Unauthorized" }, { status: 401 })
  }

  const { pickupId } = await req.json()
  const driverId = session.user.id

  if (!pickupId) {
    return NextResponse.json({ success: false, message: "Missing pickup ID" }, { status: 400 })
  }

  try {
    // Assuming `assignDriverToPickup` is a function that returns an object with success/error
    const result = await assignDriverToPickup(pickupId, driverId)

    if (result.success) {
      return NextResponse.json({ success: true })
    }

    return NextResponse.json({ success: false, message: result.error }, { status: 500 })
  } catch (error) {
    return NextResponse.json({ success: false, message: "An error occurred" }, { status: 500 })
  }
}
