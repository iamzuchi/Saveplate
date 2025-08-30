// lib/actions/driverActions.ts
"use server"


import { prisma } from "@/lib/prisma"
import { calculateDistance, calculatePrice } from "@/utils/distance"

export async function assignDriverToPickup(pickupId: string, driverId: string) {
  
  try {
    const pickup = await prisma.pickup.findUnique({
      where: { id: pickupId },
      include: { driver: true,  requester: true }, // Fix 1
    })

    if (!pickup) {
      throw new Error("Pickup not found")
    }

    if (pickup.status !== "Pending") { // Fix 2
      throw new Error("Pickup already assigned or not pending")
    }

    if (!pickup.requester.location || !pickup.driver?.location) {
      throw new Error("Requester or driver location is missing")
    }
    const distanceKm = calculateDistance(pickup.requester.location, pickup.driver.location) // Example function
    const price = calculatePrice(distanceKm)

    const updatedPickup = await prisma.pickup.update({
      where: { id: pickupId },
      data: {
        driverId,
        price, // TODO: Replace 0 with the actual delivery price calculation
        status: "Assigned",
        distanceKm, // TODO: Replace 0 with the actual distance calculation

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

