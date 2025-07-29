// app/dashboard/logistics/page.tsx
import { getServerSession } from "next-auth"
import { redirect } from "next/navigation"
import { authOptions } from "@/lib/auth"
import prisma from "@/lib/prisma"
import Link from "next/link"

export default async function LogisticsRoleRouter() {
  const session = await getServerSession(authOptions)

  if (!session || !session.user) {
    redirect("/login") // force login if not authenticated
  }

  const userId = session.user.id
  const role = session.user.role?.toLowerCase?.()



  let pickups = []

  if (role === "donor") {
    pickups = await prisma.pickup.findMany({
      where: { donation: { donorId: userId } },
      include: { donation: true },
    })
  } else if (role === "receiver") {
    pickups = await prisma.pickup.findMany({
      where: { requesterId: userId },
      include: { donation: true },
    })
  } else if (role === "driver") {
    pickups = await prisma.pickup.findMany({
      where: { driverId: userId },
      include: { donation: true },
    })
  } else {
    return <div className="p-4">Unsupported role: {role}</div>
  }
 
  if (!["donor", "receiver", "driver"].includes(role)) {
  return <div className="p-4">Unsupported role: {role}</div>
}

  if (pickups.length === 1) {
    // Auto-redirect to that one pickup
    redirect(`/dashboard/logistics/${pickups[0].id}`)
  }

  // Otherwise: show a list
  return (
    <div className="p-6 space-y-4">
      <h1 className="text-2xl font-bold">Your Logistics Pickups</h1>
      <ul className="space-y-2">
        {pickups.map((pickup) => (
          <li key={pickup.id}>
            <Link
              href={`/dashboard/logistics/${pickup.id}`}
              className="text-blue-500 underline"
            >
              Pickup #{pickup.id.slice(0, 6)} - {pickup.donation?.title || "No title"}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
