// lib/actions/driverActions.ts
"use server"

"use server"

import { prisma } from "@/lib/prisma"

export async function assignDriverToPickup(pickupId: string, driverId: string) {
  try {
    const pickup = await prisma.pickup.findUnique({
      where: { id: pickupId },
      include: { driver: true }, // Fix 1
    })

    if (!pickup) {
      throw new Error("Pickup not found")
    }

    if (pickup.status !== "Pending" || pickup.driverId) { // Fix 2
      throw new Error("Pickup already assigned or not pending")
    }

    const updatedPickup = await prisma.pickup.update({
      where: { id: pickupId },
      data: {
        driverId: driverId, // Fix 3
        status: "Assigned", // Fix 4
      },
      include: {
        driver: true, // Fix 5
      },
    })

    await prisma.user.update({ // Fix 6
      where: { id: driverId },
      data: {
        pickupsAssigned: {
          connect: { id: pickupId },
        },
      },
    })

    return { success: true, updatedPickup }
  } catch (error) {
    console.error("Assign Driver Error:", error)
    return { success: false, error: (error as Error).message }
  }
}

