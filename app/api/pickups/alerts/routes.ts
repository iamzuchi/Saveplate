import prisma from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function GET() {
  const alerts = await prisma.pickup.findMany({
    where: {
      OR: [
        { status: "Pending" },
        { status: "Assigned", createdAt: { lt: new Date(Date.now() - 2 * 3600000) } }, // 2 hours threshold
      ],
    },
    include: { donation: true, requester: true, driver: true },
  });
  return NextResponse.json(alerts);
}
