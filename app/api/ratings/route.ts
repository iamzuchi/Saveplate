import { prisma } from "@/lib/prisma"
import { NextRequest, NextResponse } from "next/server"

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { value, donationId, userId } = body

    if (!value || !donationId || !userId) {
      return NextResponse.json({ error: "Missing fields" }, { status: 400 })
    }

    // Check for existing rating
    const existing = await prisma.rating.findUnique({
      where: {
        donationId_userId: {
          donationId,
          userId
        }
      }
    })

    if (existing) {
      // Update existing rating
      await prisma.rating.update({
        where: {
          donationId_userId: {
            donationId,
            userId
          }
        },
        data: {
          value
        }
      })
    } else {
      // Create new rating
      await prisma.rating.create({
        data: {
          value,
          donationId,
          userId
        }
      })
    }

    return NextResponse.json({ success: true })

  } catch (err) {
    console.error(err)
    return NextResponse.json({ error: "Failed to process rating" }, { status: 500 })
  }
}
