import { NextRequest, NextResponse } from "next/server"
import { getServerSession } from "next-auth/next"
import { authOptions } from "@/lib/auth"
import { prisma } from "@/lib/prisma"

export async function POST(req: NextRequest) {
  const session = await getServerSession(authOptions)

  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const { donationId } = await req.json()
  const pickupCode = Math.random().toString(36).substring(2, 8).toUpperCase()
  if (!donationId) {
    return NextResponse.json({ error: "Donation ID required" }, { status: 400 })
  }

  try {
    // Confirm requester exists
    const requester = await prisma.user.findUnique({
      where: { id: session.user.id },
    })

    if (!requester) {
      return NextResponse.json({ error: "Requester not found" }, { status: 404 })
    }

    // Create the pickup
    const pickup = await prisma.pickup.create({
      data: {
        donationId,
        requesterId: session.user.id,
        status: "Pending",
        pickupCode,
      },
    })

    return NextResponse.json(pickup, { status: 201 })

  } catch (error) {
    console.error("Failed to request pickup:", error)
    return NextResponse.json({ error: "Something went wrong" }, { status: 500 })
  }
}


// export async function GET(req: NextRequest) {
//   const session = await getServerSession(authOptions)
//   if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })

//   const userRole = session.user.role
//   const userId = session.user.id

//   let pickups

//   if (userRole === "DONOR") {
//     pickups = await prisma.pickup.findMany({
//       where: { donation: { donorId: userId } },
//       include: { donation: true, driver: true, requester: true }
//     })
//   } else if (userRole === "RECEIVER") {
//     pickups = await prisma.pickup.findMany({
//       where: { requesterId: userId },
//       include: { donation: true, driver: true, requester: true }
//     })
//   } else if (userRole === "DRIVER") {
//     pickups = await prisma.pickup.findMany({
//       where: {
//         OR: [
//           { status: "Pending" },
//           { driverId: userId } // show both open pickups and assigned to them
//         ]
//       },
//       include: { donation: true, driver: true, requester: true },
//       orderBy: { createdAt: "desc" }
//     })
//   }

//   return NextResponse.json(pickups)
// }

export async function GET(req: NextRequest) {
  const session = await getServerSession(authOptions)
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })

  const userRole = session.user.role
  const userId = session.user.id

  const page = parseInt(req.nextUrl.searchParams.get("page") || "1")
  const pageSize = parseInt(req.nextUrl.searchParams.get("pageSize") || "10")
  const skip = (page - 1) * pageSize

  let pickups: Awaited<ReturnType<typeof prisma.pickup.findMany>> = []
  let total = 0

  if (userRole === "DONOR") {
    pickups = await prisma.pickup.findMany({
      where: { donation: { donorId: userId } },
      include: { donation: true, driver: true, requester: {
        select: { name: true, address: true, email: true, }
      } },
      skip,
      take: pageSize,
      orderBy: { createdAt: "desc" }
    })
    total = await prisma.pickup.count({ where: { donation: { donorId: userId } } })
  } else if (userRole === "RECEIVER") {
    pickups = await prisma.pickup.findMany({
      where: { requesterId: userId },
      include: { donation: true, driver: true, requester: true },
      skip,
      take: pageSize,
      orderBy: { createdAt: "desc" }
    })
    total = await prisma.pickup.count({ where: { requesterId: userId } })
  } else if (userRole === "DRIVER") {
    pickups = await prisma.pickup.findMany({
      where: {
        OR: [
          { status: "Pending" },
          { driverId: userId }
        ]
      },
      include: { donation: true, driver: true, requester: true },
      skip,
      take: pageSize,
      orderBy: { createdAt: "desc" }
    })
    total = await prisma.pickup.count({
      where: {
        OR: [
          { status: "Pending" },
          { driverId: userId }
        ]
      }
    })
  }

  return NextResponse.json({ pickups, total })
}

// Add PATCH for marking delivered and triggering payment
export async function PATCH(req: NextRequest) {
  const session = await getServerSession(authOptions)
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })

  const body = await req.json()
  const { pickupId,  } = body

  try {
    const updatedPickup = await prisma.pickup.update({
      where: { id: pickupId },
      data: {
        status: "Delivered",
        deliveredAt: new Date() as any
      },
      include: { donation: true, driver: true, requester: true }
    })

    // Trigger Flutterwave Payment Logic Here (e.g., via webhook or SDK)

    return NextResponse.json({ message: "Pickup marked as delivered", updatedPickup })
  } catch (err) {
    return NextResponse.json({ error: "Failed to update pickup" }, { status: 500 })
  }
}


