"use client"

import React from "react"
import Image from "next/image"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Pickup } from "@prisma/client"
import { CarIcon } from "lucide-react" // or any icon you prefer

interface DriverCardProps {
  pickup?: Pickup & {
    driver?: {
      name: string
      email?: string
      address?: string
      vehicleName?: string
      licensePlate?: string
      vehicleType?: string
      driverImage?: string
    }
    distanceKm?: number
    price?: number
    status: string
  }
}

const getStatusColor = (status: string) => {
  switch (status) {
    case "Pending":
      return "bg-yellow-200 text-yellow-800"
    case "Assigned":
      return "bg-blue-200 text-blue-800"
    case "Picked":
      return "bg-orange-200 text-orange-800"
    case "Delivered":
      return "bg-green-200 text-green-800"
    default:
      return "bg-gray-200 text-gray-800"
  }
}

const DriverCard: React.FC<DriverCardProps> = ({ pickup }) => {
  if (!pickup || !pickup.driver) {
    return (
      <Card className="w-full max-w-sm border shadow rounded-xl p-4 text-center">
        <p className="text-sm text-gray-600">Looking for nearby drivers...</p>
      </Card>
    )
  }

  const driver = pickup.driver
  return (
    <Card className="w-full max-w-sm border shadow rounded-xl p-4">
      <CardHeader className="space-y-2">
        <CardTitle className="text-lg font-semibold">Assigned Driver</CardTitle>
        <Badge className={getStatusColor(pickup.status)}>{pickup.status}</Badge>

        <div className="relative w-24 h-24 rounded-full overflow-hidden border mt-2 mx-auto">
          <Image
            src={driver.driverImage || "/placeholder-avatar.png"}
            alt={driver.name}
            fill
            className="object-cover"
          />
        </div>
      </CardHeader>

      <CardContent className="space-y-2 text-sm">
        <div><strong>Name:</strong> {driver.name}</div>
        {driver.email && <div><strong>Email:</strong> {driver.email}</div>}
        {driver.address && <div><strong>Address:</strong> {driver.address}</div>}
        {driver.vehicleName && <div><strong>Vehicle:</strong> {driver.vehicleName}</div>}
        {driver.licensePlate && <div><strong>Plate:</strong> {driver.licensePlate}</div>}

        {driver.vehicleType && (
          <div className="flex items-center gap-1">
            <CarIcon className="w-4 h-4 text-gray-600" />
            <Badge variant="outline" className="text-xs">
              {driver.vehicleType}
            </Badge>
          </div>
        )}

        {pickup.distanceKm && (
          <div><strong>Distance:</strong> {pickup.distanceKm.toFixed(2)} km</div>
        )}
        {pickup.price && (
          <div><strong>Price:</strong> ₦{pickup.price.toLocaleString()}</div>
        )}
      </CardContent>
    </Card>
  )
}

export default DriverCard
