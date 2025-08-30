"use client"

import { format } from "date-fns"
import { useState, useTransition } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { toast } from "sonner"
import axios from "axios"

interface DeliveryDetailsTableProps {
  pickup: any
  sessionRole: "DRIVER" | "DONOR" | "RECEIVER"
}

export const DeliveryDetailsTable = ({ pickup, sessionRole }: DeliveryDetailsTableProps) => {
  const router = useRouter()
  const [isPending, startTransition] = useTransition()
  const [loading, setLoading] = useState(false)

  const handleStatusUpdate = async (newStatus: string) => {
    setLoading(true)
    const res = await fetch(`/api/pickups/${pickup.id}/status`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ newStatus }),
    })

    if (res.ok) {
      startTransition(() => router.refresh())
    } else {
      alert("Failed to update status.")
    }

    setLoading(false)
  }

  const handlePayment = async () => {
    setLoading(true)
    try {
      // Send a request to your backend to initiate payment
      const res = await axios.post("/api/payments/initiate", {
        amount: pickup.price,
        email: pickup.requester.email,
        name: pickup.requester.name,
        pickupId: pickup.id,
      })

      // Redirect to Flutterwave payment page
      if (res.data && res.data.data && res.data.data.link) {
        window.location.href = res.data.data.link
      } else {
        toast.error("Error with the payment process.")
      }
    } catch (err) {
      console.error("Payment error:", err)
      toast.error("Failed to initiate payment.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="bg-white shadow rounded-xl p-4 space-y-2">
      <h3 className="font-semibold text-lg mb-3">Delivery Details</h3>
      <table className="w-full text-sm table-auto border">
        <tbody>
          <tr><td className="font-medium p-2 border">Pickup Status</td><td className="p-2 border">{pickup.status}</td></tr>
          <tr><td className="font-medium p-2 border">Scheduled Time</td><td className="p-2 border">{pickup.scheduledTime ? format(new Date(pickup.scheduledTime), "PPPpp") : "N/A"}</td></tr>
          <tr><td className="font-medium p-2 border">Picked At</td><td className="p-2 border">{pickup.pickedAt ? format(new Date(pickup.pickedAt), "PPPpp") : "N/A"}</td></tr>
          <tr><td className="font-medium p-2 border">Delivered At</td><td className="p-2 border">{pickup.deliveredAt ? format(new Date(pickup.deliveredAt), "PPPpp") : "N/A"}</td></tr>
          <tr><td className="font-medium p-2 border">Price</td><td className="p-2 border">{pickup.price ? `$${pickup.price.toFixed(2)}` : "N/A"}</td></tr>
          <tr><td className="font-medium p-2 border">Distance</td><td className="p-2 border">{pickup.distanceKm ? `${pickup.distanceKm.toFixed(1)} km` : "N/A"}</td></tr>
          <tr><td className="font-medium p-2 border">Payment Status</td><td className="p-2 border">{pickup.paymentStatus}</td></tr>
        </tbody>
      </table>

      {sessionRole === "DRIVER" && (
        <div className="mt-4 space-x-2">
          {pickup.status === "Assigned" && (
            <Button disabled={isPending} onClick={() => handleStatusUpdate("Picked")}>
              {loading ? "Updating..." : "Mark as Picked"}
            </Button>
          )}
          {pickup.status === "Picked" && (
            <Button disabled={isPending} onClick={() => handleStatusUpdate("Delivered")}>
              {loading ? "Updating..." : "Mark as Delivered"}
            </Button>
          )}
        </div>
      )}

      {/* Display Pay Button for Receiver when the delivery is completed */}
      {sessionRole === "RECEIVER" && pickup.status === "Delivered" && (
        <div className="mt-4">
          <Button onClick={handlePayment} className="w-full bg-green-600 text-white rounded hover:bg-green-700">
            {loading ? "Processing Payment..." : "Pay Now"}
          </Button>
        </div>
      )}
    </div>
  )
}
