// app/dashboard/drivers/page.tsx
"use client"

import { useEffect, useState } from "react"
import axios from "axios"
import { useSession } from "next-auth/react"
import { toast } from "sonner"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import MapView from "@/components/MapView"
import ActivePickups from "@/components/logistics/ActivePickups"
import AlertsPanel from "@/components/logistics/AlertsPanel"
import DriverStats from "@/components/logistics/DriverStats"

type Pickup = {
  id: string
  status: string
  donation: {
    title: string
    pickupLat: number
    pickupLng: number
    urgency: string
    destination: string
    foodType: string
    dropOffDate: string
  }
  requester: { name: string }
  driver?: { name: string }
}

export default function DriverLogisticsPage() {
  const { data: session } = useSession()
  const [pickups, setPickups] = useState<Pickup[]>([])
  const [driverLocation, setDriverLocation] = useState<{ lat: number; lng: number }>({ lat: 6.5244, lng: 3.3792 })

  const fetchPickups = async () => {
    const res = await axios.get("/api/pickups")
    setPickups(res.data)
  }

  useEffect(() => { fetchPickups() }, [])

  useEffect(() => {
    navigator.geolocation.getCurrentPosition(
      (pos) => setDriverLocation({ lat: pos.coords.latitude, lng: pos.coords.longitude }),
      (err) => console.error(err)
    )
  }, [])

  const assignPickup = async (pickupId: string): Promise<void> => {
    try {
      await axios.put(`/api/pickups/${pickupId}/assign`)
      toast.success("Pickup assigned")
      fetchPickups()
    } catch {
      toast.error("Failed to assign pickup")
    }
  }

  const pickupMarkers = pickups.map(p => ({
    id: p.id,
    lat: p.donation.pickupLat,
    lng: p.donation.pickupLng,
    title: p.donation.title
  }))

  const getStatusVariant = (status: string) => {
    switch (status) {
      case "Pending": return "outline"
      case "Assigned": return "default"
      case "Picked": return "secondary"
      case "Delivered": return "default"
      case "Delayed": return "destructive"
      default: return "secondary"
    }
  }

  return (
    <div className="space-y-6 p-4 bg-gray-50 min-h-screen">
      <DriverStats />
      {/* <MapView center={driverLocation} pickups={pickupMarkers} /> */}
      <AlertsPanel />
      <ActivePickups pickups={pickups} onAssignAction={assignPickup} session={session} />
    </div>
  )
}
