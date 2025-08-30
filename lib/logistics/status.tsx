import prisma from "../prisma";
import { PickupStatus } from "@prisma/client"; // Import the enum

export async function getNewStatus(pickupId: string, newStatus: PickupStatus) {
  const pickup = await prisma.pickup.findUnique({
    where: { id: pickupId },
    include: {
      driver: true,
      requester: true,
      donation: {
        include: {
          donor: true,
        },
      },
    },
  });

  if (!pickup) {
    throw new Error("Pickup not found");
  }

  const updatedPickup = await prisma.pickup.update({
    where: { id: pickupId },
    data: {
      
      status: newStatus, // Now type-safe
      pickedAt: newStatus === "Picked" ? new Date() : undefined,
      deliveredAt: newStatus === "Delivered" ? new Date() : undefined,
    },
  });

  return updatedPickup;
}