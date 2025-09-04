import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const donorId = searchParams.get("donorId");

    if (!donorId) {
      return NextResponse.json({ error: "donorId is required" }, { status: 400 });
    }

    const donations = await prisma.donation.findMany({
      where: { donorId },
      include: {
        donor: true,
        ratings: true,
        pickups: true,
      },
      orderBy: {
        createdAt: "desc",
      },
    });

    return NextResponse.json({ donations });
  } catch (error) {
    console.error("Error fetching dashboard donations:", error);
    return NextResponse.json({ error: "Failed to fetch donations" }, { status: 500 });
  }
}
