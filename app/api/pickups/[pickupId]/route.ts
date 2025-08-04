import { getPickupData } from "@/lib/pickup";
import { NextRequest } from "next/server";

export async function GET(
  req: NextRequest,
  { params }: { params: Record<string, string> }
) {
  try {
    const pickupId = params.pickupId;
    const pickupData = await getPickupData(pickupId);

    return new Response(JSON.stringify(pickupData), { status: 200 });
  } catch (error) {
    console.error("API Pickup error:", error);
    return new Response(JSON.stringify({ error: "Failed to fetch pickup data" }), {
      status: 500,
    });
  }
}
