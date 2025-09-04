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

  await prisma.donation.create({
    data: {
      title: body.title,
      description: body.description || "",
      category: body.category,
      expiryDate: new Date(body.expiryDate),
      pickupLat: body.pickupLat,
      pickupLng: body.pickupLng,
      itemSize: body.itemSize,
      image: body.image,
      donor: {
        connect: { id: session.user.id! }, // Ensure the donorId matches the session user
      },
    },
  });

  const donations = await prisma.donation.findMany({
    include: {
      donor: {
        select: { name: true, restaurantAddress: true },
      },
    },
  });

  return NextResponse.json(donations, { status: 201 });
}


// export async function GET(req: Request) {
//   try {
//   const { searchParams } = new URL(req.url);
  
//   const donorId = searchParams.get("donorId");
//   const lat = parseFloat(searchParams.get("lat") || "0");
//   const lng = parseFloat(searchParams.get("lng") || "0");

//   const donations = await prisma.donation.findMany({
//     where: donorId ? { donorId } : {},
//     include: {
//       donor: true,
//       ratings: true,
//       pickups: true,
//     },
//     orderBy: {
//       createdAt: "desc",
//     },
//     // where: {
//     //   expiryDate: { gt: new Date() },
//     // },
//   });
//  // Debugging log to check fetched donations

//   return NextResponse.json(donations);
// } catch (error) {
//   console.error("Error fetching donations:", error);
//   return NextResponse.json({ error: "Failed to fetch donations" }, { status: 500 });
//   }
// }

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);

    const donorId = searchParams.get("donorId");

    const donations = await prisma.donation.findMany({
      where: donorId ? { donorId } : {},
      include: {
        donor: true,
        ratings: true,
        pickups: true,
      },
      orderBy: {
        createdAt: "desc",
      },
    });

    return NextResponse.json(donations);
  } catch (error) {
    console.error("Error fetching donations:", error);
    return NextResponse.json({ error: "Failed to fetch donations" }, { status: 500 });
  }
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

