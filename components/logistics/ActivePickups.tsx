"use client"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"

type Pickup = {
  id: string
  status: string
  donation: {
    title: string
    urgency: string
  }
  requester: { name: string }
  driver?: { name: string }
}

type Props = {
  pickups: Pickup[]
  session: any
  onAssignAction: (id: string) => void
}

export default function ActivePickups({ pickups, session, onAssignAction }: Props) {
  const getStatusVariant = (status: string) => {
    switch (status) {
      case "Pending":
        return "outline"
      case "Assigned":
        return "default"
      case "Picked":
        return "secondary"
      case "Delivered":
        return "success"
      case "Delayed":
        return "destructive"
      default:
        return "secondary"
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-orange-500">Active Pickups</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {pickups.map((pickup) => (
          <div key={pickup.id} className="flex flex-col sm:flex-row sm:items-center justify-between border-b pb-3">
            <div className="space-y-1">
              <p className="font-medium">{pickup.donation.title}</p>
              <p className="text-sm text-gray-500">Requested by: {pickup.requester.name}</p>
              {pickup.driver && <p className="text-sm text-gray-500">Driver: {pickup.driver.name}</p>}
              <Badge variant={getStatusVariant(pickup.status)}>{pickup.status}</Badge>
            </div>

            {session?.user.role === "DRIVER" && !pickup.driver && (
              <Button
                onClick={() => onAssignAction(pickup.id)}
                className="mt-2 sm:mt-0 bg-orange-500 hover:bg-orange-600"
              >
                Accept Pickup
              </Button>
            )}
          </div>
        ))}

        {pickups.length === 0 && <p className="text-sm text-gray-500">No pickups yet.</p>}
      </CardContent>
    </Card>
  )
}
