import prisma from "./prisma"

export async function getPickupData(pickupId: string) {
  const pickup = await prisma.pickup.findUnique({
    where: { id: pickupId },
    include: {
      driver: {
        include: {
          pickupsAssigned: true, 
        },
      },
      requester: {
        include: {
          pickupsRequested: true, 
        },
      },  
      donation: {
        include: {
          donor: {
            include: {
              donations: true,
              ratings: true,
            },
          },
        },
      },
      payment: true,
    },
  });

  if (!pickup || !pickup.donation?.donor || !pickup.requester) {
    throw new Error("Invalid pickup data");
  }

  const { driver, requester } = pickup;
  const donor = pickup.donation.donor;

  const distanceDriverToDonor = 2.4;
  const distanceDonorToRequester = 4.7;

  // Optional mock data setup for UI display
  const totalPaid = pickup.payment?.reduce((sum, p) => sum + p.amount, 0) || 0;

  return {
    pickup,
    driver,
    donor,
    requester: {
      ...requester,
      receivedCount: requester.pickupsRequested.length,
      amountSpent: totalPaid,
    },
    distanceDriverToDonor,
    distanceDonorToRequester,
  };
}



