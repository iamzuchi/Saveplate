import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { LogisticsDashboard } from "@/components/logistics/LogisticsDashboard"
import { getPickupData } from "@/lib/pickup"
import { notFound } from "next/navigation"


interface Logisticsprops {
  params: Promise<{ pickupId: string }>
}

export default async function LogisticsPage(props: Logisticsprops) {
  const session = await getServerSession(authOptions)
  if (!session || !session.user) notFound()

  const sessionRole = session.user.role?.toLowerCase() || "donor"
  const userId = session.user.id
  const { pickupId } = await props.params
  const pickupData = await getPickupData(pickupId)
 
  const { pickup, driver, donor, requester: receiver } = pickupData

  // Protect against unauthorized access
  const authorized =
    (sessionRole === "donor" && pickup.donation.donorId === userId) ||
    (sessionRole === "receiver" && pickup.requesterId === userId) ||
    (sessionRole === "driver" && pickup.driverId === userId)

  if (!authorized) {
    notFound()
  }

  // Ensure IDs are numbers before passing into roleData
  const roleData = {
    driver: driver?.id ? Number(driver.id) : undefined, // Convert to number if needed
    donor: donor?.id ? Number(donor.id) : undefined,   // Convert to number if needed
    receiver: receiver?.id ? Number(receiver.id) : undefined, // Convert to number if needed
  }

  return (
    <LogisticsDashboard 
      pickupId={pickupId}
      sessionRole={sessionRole}
      data={pickupData}
      roleData={roleData} // Now passing numbers
    />
  )
}
