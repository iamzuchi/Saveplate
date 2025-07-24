import { prisma } from "@/lib/prisma"
import { NextResponse } from "next/server"

export async function GET() {
  const total = await prisma.pickup.count()
  const assigned = await prisma.pickup.count({ where: { status: "Assigned" } })
  const picked = await prisma.pickup.count({ where: { status: "Picked" } })

  return NextResponse.json({ total, assigned, picked })
}
