import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const donorId = searchParams.get("donorId");

    if (!donorId) {
      return NextResponse.json({ error: "donorId is required" }, { status: 400 });
    }

    // Fetch all donations by this donor
    const donations = await prisma.donation.findMany({
      where: { donorId },
      include: {
        donor: true,
        ratings: true,
        pickups: {
          include: {
            requester: true,
            donation: true,
          },
        },
      },
      orderBy: {
        createdAt: "desc",
      },
    });

    // Calculate stats
    const totalMealsServed = 12500000; // Placeholder - would need to calculate from actual meal data
    const totalDeliveries = donations.reduce((acc, donation) => {
      return acc + donation.pickups.filter((p: any) => p.status === "Delivered").length;
    }, 0);
    const totalRequestsMade = donations.reduce((acc, donation) => {
      return acc + donation.pickups.length;
    }, 0);
    const pendingRequests = donations.reduce((acc, donation) => {
      return acc + donation.pickups.filter((p: any) => p.status === "Pending" || p.status === "Assigned").length;
    }, 0);

    // Get recent donations (last 4)
    const recentDonations = donations.slice(0, 4).map(d => ({
      donor: d.donor.name || d.donor.restaurantName || "Anonymous",
      item: d.title || `${d.category} donation`,
      date: new Date(d.createdAt).toLocaleDateString("en-GB", { day: "2-digit", month: "2-digit", year: "numeric" }).replace(/\//g, " "),
      status: "Completed",
    }));

    // Get delivery tracking (all pickups from this donor's donations)
    const deliveryTracking = donations
      .flatMap(d => d.pickups.map((p: any) => ({
        recipient: `To ${p.requester.name || p.requester.restaurantName || "Recipient"}`,
        items: `${d.title || d.category}`,
        eta: p.status === "Delivered" ? `E.T.A: ${new Date(p.deliveredAt || p.createdAt).toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" })} ago` 
              : p.status === "Picked" || p.status === "Assigned" ? `E.T.A: 30 mins`
              : `E.T.A: Today`,
        status: p.status === "Delivered" ? "Delivered" : p.status === "Picked" || p.status === "Assigned" ? "Enroute" : "Pending",
      })))
      .slice(0, 3); // Latest 3 deliveries

    return NextResponse.json({
      donations,
      stats: {
        totalMealsServed,
        totalDeliveries,
        totalRequestsMade,
        pendingRequests,
      },
      recentDonations,
      deliveryTracking,
    });
  } catch (error) {
    console.error("Error fetching dashboard donations:", error);
    return NextResponse.json({ error: "Failed to fetch donations" }, { status: 500 });
  }
}
