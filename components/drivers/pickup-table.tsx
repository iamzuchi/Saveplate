// components/PickupTable.tsx
"use client"

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Table, TableHeader, TableBody, TableRow, TableCell, TableHead } from "@/components/ui/table"
import { Loader2, MoreVertical } from "lucide-react"

type Pickup = {
  id: string
  price: number
  status: string
  distanceKm: number | null
  deliveredAt: string | null
  donation: { title: string }
  driver?: { name: string }
  requester: { name: string; address?: string, email: string,}
  createdAt: string
}

export default function PickupTable() {
  const [pickups, setPickups] = useState<Pickup[]>([])
  const [loading, setLoading] = useState(false)
  const [page, setPage] = useState(1)
  const [total, setTotal] = useState(0)

  const fetchPickups = async () => {
    setLoading(true)
    const res = await fetch(`/api/pickups?page=${page}&pageSize=5`)
    const data = await res.json()
    setPickups(data.pickups)
    setTotal(data.total)
    setLoading(false)
  }

  const acceptPickup = async (pickupId: string) => {
    setLoading(true)
    await fetch(`/api/pickups/${pickupId}/accept`, {
      method: "PATCH"
    })
    await fetchPickups()
  }

  const markDelivered = async (id: string) => {
    setLoading(true)
    await fetch(`/api/pickups`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id })
    })
    await fetchPickups()
  }

  const initiatePayment = async (pickup: Pickup) => {
    const res = await fetch("/api/payments/initiate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        amount: pickup.price,
        email: pickup.requester.email,
        name: pickup.requester.name,
        pickupId: pickup.id,
      }),
    })

    const data = await res.json()
    if (data?.data?.link) {
      window.location.href = data.data.link
    } else {
      alert("Payment initiation failed.")
    }
  }

  const renderStatusBadge = (status: string) => {
    const colorMap: Record<string, string> = {
      Pending: "bg-orange-100 text-orange-700",
      Assigned: "bg-blue-100 text-blue-700",
      Picked: "bg-purple-100 text-purple-700",
      Delivered: "bg-green-100 text-green-700",
    }

    return (
      <span
        className={`px-2 py-1 text-xs font-medium rounded-full ${colorMap[status] || "bg-gray-100 text-gray-700"}`}
      >
        {status}
      </span>
    )
  }

  useEffect(() => {
    fetchPickups()
  }, [page])

  return (
    <div className="space-y-4">
      <Table>
        <TableHeader>
          <TableRow className="bg-gray-50 text-sm font-semibold text-gray-600">
            <TableHead>Donation</TableHead>
            <TableHead>Requester</TableHead>
            <TableHead>Driver</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Distance (km)</TableHead>
            <TableHead>Delivered</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {pickups.map((pickup) => (
            <TableRow key={pickup.id} className="border-b">
              <TableCell>{pickup.donation.title}</TableCell>
              <TableCell>{pickup.requester.name}</TableCell>
              <TableCell>
                {pickup.driver?.name ?? "Unassigned"}
                <br />
                <span className="text-xs text-gray-500">{pickup.requester?.address ?? ""}</span>
              </TableCell>
              <TableCell>{renderStatusBadge(pickup.status)}</TableCell>
              <TableCell>{pickup.distanceKm?.toFixed(2) ?? "N/A"}</TableCell>
              <TableCell>
                {pickup.deliveredAt ? new Date(pickup.deliveredAt).toLocaleString() : "—"}
              </TableCell>
              <TableCell className="text-right">
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon">
                      <MoreVertical className="w-4 h-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    {pickup.status === "Pending" && !pickup.driver && (
                      <DropdownMenuItem onClick={() => acceptPickup(pickup.id)}>
                        Accept
                      </DropdownMenuItem>
                    )}
                    {pickup.status !== "Delivered" && (
                      <DropdownMenuItem onClick={() => markDelivered(pickup.id)}>
                        Mark Delivered
                      </DropdownMenuItem>
                    )}
                    <DropdownMenuItem onClick={() => initiatePayment(pickup)}>
                      Pay Driver
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      <div className="flex items-center justify-between pt-4">
        <Button disabled={page === 1} onClick={() => setPage((p) => p - 1)}>
          Previous
        </Button>
        <span className="text-sm text-gray-600">Page {page}</span>
        <Button disabled={pickups.length < 5} onClick={() => setPage((p) => p + 1)}>
          Next
        </Button>
      </div>

      {loading && <Loader2 className="animate-spin mx-auto text-orange-500" />}
    </div>
  )
}
