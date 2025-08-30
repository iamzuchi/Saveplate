import { getNewStatus } from "@/lib/logistics/status";
// import prisma from "@/lib/prisma";
import { PickupStatus } from "@prisma/client";
import { NextResponse } from "next/server";

export async function PATCH(
  req: Request,
  context: any
) {
  const { pickupId } = context.params;

  try {
    const { newStatus } = await req.json();
    const updated = await getNewStatus(pickupId, newStatus as PickupStatus);

    return NextResponse.json(updated);
  } catch (err) {
    console.error("Patch error:", err);
    return NextResponse.json({ error: "Update failed" }, { status: 500 });
  }
}