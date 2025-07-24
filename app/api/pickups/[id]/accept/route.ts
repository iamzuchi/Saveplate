import { authOptions } from "@/lib/auth"
import prisma from "@/lib/prisma"
import { getServerSession } from "next-auth"
import { NextRequest, NextResponse } from "next/server"
import { getDistanceInKm } from "@/lib/distance" // you'll create this util


export async function POST(_req:Request, { params }: { params: { id: string } }) {
  const session = await getServerSession(authOptions)
  if (!session || session.user.role !== "DRIVER") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const pickupId = params.id

  await prisma.pickup.update({
    where: { id: pickupId },
    data: { driverId: session.user.id, status: "Assigned" }
  })

  return NextResponse.json({ message: "Pickup accepted" })
}


export async function PATCH(request: Request, { params }: { params: { id: string } }) {
  const session = await getServerSession(authOptions)
  if (!session || session.user.role !== "DRIVER") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const driverId = session.user.id
  const pickupId = params.id

  const pickup = await prisma.pickup.findUnique({
    where: { id: pickupId },
    include: {
      donation: { include: { donor: true } },
      requester: true
    }
  })

  if (!pickup || pickup.driverId) {
    return NextResponse.json({ error: "Invalid or already assigned pickup" }, { status: 400 })
  }

  // 1. Calculate distance (donor -> requester)
  const donorAddress = pickup.donation.donor.address
  const requesterAddress = pickup.requester.address

  if (!donorAddress || !requesterAddress) {
    return NextResponse.json({ error: "Missing address" }, { status: 400 })
  }

  const distance = await getDistanceInKm(donorAddress, requesterAddress)
  const price = distance * 150 // ₦150 per km

  // 2. Update pickup
  const updated = await prisma.pickup.update({
    where: { id: pickupId },
    data: {
      driverId,
      status: "Assigned",
      price,
      paymentStatus: "Pending"
    },
    include: {
      driver: true,
      requester: true,
      donation: { include: { donor: true } }
    }
  })

  return NextResponse.json(updated)
}
