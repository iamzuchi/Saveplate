import { NextRequest, NextResponse } from "next/server"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import prisma from "@/lib/prisma"

export async function PUT(req: NextRequest, context: { params: { id: string } }) {
  const session = await getServerSession(authOptions)

  if (!session || session.user.role !== "DRIVER") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const pickupId = context.params.id

  try {
    const pickup = await prisma.pickup.update({
      where: { id: pickupId },
      data: {
        driverId: session.user.id,
        status: "Assigned",
      },
    })

    return NextResponse.json(pickup)
  } catch (error) {
    console.error(error)
    return NextResponse.json({ error: "Failed to assign pickup" }, { status: 500 })
  }
}
