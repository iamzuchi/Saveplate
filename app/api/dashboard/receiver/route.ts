// pages/api/dashboard/receiver.ts
import { NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"

export async function GET() {
  try {
    // Fetching donation stats (number of donations and sum of a specific numeric field like value)
    const donationsStats = await prisma.donation.aggregate({
      _count: {
        id: true, // Count the number of donations
      },
      _sum: {
        pickupLat: true, // Sum the 'pickupLat' field (assuming 'pickupLat' is a valid numeric field for the Donation model)
      },
    });

    // Calculate totalMeals and totalDeliveries
    const totalMeals = donationsStats._sum?.pickupLat ?? 0; // Sum of all donation pickupLats
    const totalDeliveries = donationsStats._count?.id ?? 0; // Count of all donations

    // Fetch recent activities (latest 5 donations)
    const recentActivities = await prisma.donation.findMany({
      orderBy: { createdAt: "desc" },
      take: 5,
      include: {
        donor: true,
      },
    });

    // Fetch delivery tracking (all active deliveries excluding cancelled)
    const deliveryTracking = await prisma.pickup.findMany({
      where: {
        status: { not: "Cancelled" },
      },
      include: {
        donation: true,
      },
    });

    // Return the aggregated data along with recent activities and delivery tracking
    return NextResponse.json({
      donationsStats: {
        totalMeals,
        totalDeliveries,
      },
      recentActivities,
      deliveryTracking,
    });
  } catch (error) {
    console.error("Error fetching receiver dashboard data", error);
    return NextResponse.json({ error: "Failed to fetch data" }, { status: 500 });
  }
}
