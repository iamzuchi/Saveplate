"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"

export default function AssignPickupButton({ pickupId }: { pickupId: string }) {
  const router = useRouter()
  const [loading, setLoading] = useState(false)

  async function handleAssign() {
    setLoading(true) // Set loading state

    const res = await fetch("/api/driver/assign", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ pickupId }),
    })

    setLoading(false) // Reset loading state after request completes

    if (res.ok) {
      // Redirect to logistics detail page after assigning the driver
      router.push(`/dashboard/logistics/${pickupId}`)
    } else {
      const error = await res.json()
      alert("Failed to assign driver: " + error.message) // Optional: replace with toast for better UX
    }
  }

  return (
    <button
      onClick={handleAssign}
      className="bg-orange-500 text-white px-3 py-1 rounded hover:bg-orange-600"
      disabled={loading}
    >
      {loading ? "Assigning..." : "Accept"}
    </button>
  )
}
