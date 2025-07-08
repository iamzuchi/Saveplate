import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const session = await getServerSession(authOptions);

  if (!session || session.user.role !== "DONOR") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 403 });
  }

  const body = await req.json();

  const { title, imageUrl, category, expiresAt, pickupLat, pickupLng } = body;

  const donation = await prisma.donation.create({
    data: {
      title,
      imageUrl,
      category,
      expiresAt: new Date(expiresAt),
      pickupLat,
      pickupLng,
      donorId: session.user.id!, // donorId is always defined for authorized users
    },
  });

  return NextResponse.json(donation, { status: 201 });
}

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const lat = parseFloat(searchParams.get("lat") || "0");
  const lng = parseFloat(searchParams.get("lng") || "0");

  const donations = await prisma.donation.findMany({
    where: {
      expiresAt: { gt: new Date() },
    },
  });

  return NextResponse.json(donations);
}
export async function DELETE(req: Request) {
  const session = await getServerSession(authOptions);

  if (!session || session.user.role !== "DONOR") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 403 });
  }

  const body = await req.json();
  const { id } = body;

  const donation = await prisma.donation.delete({
    where: {
      id,
      donorId: session.user.id!, // Ensure the donorId matches the session user
    },
  });

  return NextResponse.json(donation, { status: 200 });
}

