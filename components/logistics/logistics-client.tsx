"use client"

import { useState, useEffect } from "react"
import { Skeleton } from "@/components/ui/skeleton"
import Link from "next/link"
import AssignPickupButton from "@/components/logistics/AssignPickupButton"
import { Donation, Pickup, User } from "@prisma/client"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "../ui/card"
import { Button } from "../ui/button"

type FullPickup = Pickup & {
  donation: Donation | null
}

type FullUnassignedPickup = Pickup & {
  donation: Donation | null
  requester: User | null
}

export default function LogisticsClient({
  role,
  pickups,
  unassignedPickups,
}: {
  role: "donor" | "receiver" | "driver"
  pickups: FullPickup[]
  unassignedPickups: FullUnassignedPickup[]
}) {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1200) // fake skeleton delay
    return () => clearTimeout(timer)
  }, [])

return (
    <div className="p-6 space-y-8">
      <div>
        <h1 className="text-2xl font-bold mb-2">Your Logistics Pickups</h1>

        {loading ? (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {[...Array(3)].map((_, i) => (
              <Card key={i} className="shadow-sm p-4 space-y-3">
                <Skeleton className="h-6 w-2/3" />
                <Skeleton className="h-4 w-1/2" />
                <Skeleton className="h-9 w-24 rounded-md" />
              </Card>
            ))}
          </div>
        ) : pickups.length === 0 ? (
          <p className="text-gray-500">No pickups yet.</p>
        ) : (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {pickups.map((pickup) => (
              <Card key={pickup.id} className="shadow-sm">
                <CardHeader>
                  <CardTitle>{pickup.donation?.title || "Untitled Pickup"}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-gray-600">
                    Pickup ID: {pickup.id.slice(0, 6)}
                  </p>
                  <p className="text-sm text-gray-600">Status: {pickup.status}</p>
                </CardContent>
                <CardFooter>
                  <Button asChild className="bg-orange-500 hover:bg-orange-600 text-white">
                    <Link href={`/dashboard/logistics/${pickup.id}`}>
                      View Details
                    </Link>
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        )}
      </div>

      {role === "driver" && (
        <div>
          <h2 className="text-xl font-semibold mt-6">Available Pickups</h2>

          {loading ? (
            <div className="space-y-4 mt-4">
              {[...Array(3)].map((_, i) => (
                <div
                  key={i}
                  className="flex items-center justify-between border p-3 rounded"
                >
                  <Skeleton className="h-4 w-32" />
                  <Skeleton className="h-4 w-28" />
                  <Skeleton className="h-8 w-16" />
                </div>
              ))}
            </div>
          ) : unassignedPickups.length === 0 ? (
            <p className="text-gray-500">No pending pickups available.</p>
          ) : (
            <table className="w-full mt-4 border">
              <thead>
                <tr className="bg-gray-100">
                  <th className="p-2 border text-left">Title</th>
                  <th className="p-2 border text-left">Requester</th>
                  <th className="p-2 border">Action</th>
                </tr>
              </thead>
              <tbody>
                {unassignedPickups.map((pickup) => (
                  <tr key={pickup.id}>
                    <td className="p-2 border">
                      {pickup.donation?.title || "Untitled"}
                    </td>
                    <td className="p-2 border">
                      {pickup.requester?.name || "Unknown"}
                    </td>
                    <td className="p-2 border text-center">
                      <AssignPickupButton pickupId={pickup.id} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}
    </div>
  )
}
