import { prisma } from "@/lib/prisma"
import { NextResponse } from "next/server"

export async function GET() {
  const data = await prisma.$queryRawUnsafe(`
    SELECT DATE_TRUNC('day', "createdAt") as date, COUNT(*) as count
    FROM "Pickup"
    GROUP BY date
    ORDER BY date ASC
  `)

  return NextResponse.json(data)
}
