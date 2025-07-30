"use client"

import { useRouter } from "next/navigation"

export default function AssignPickupButton({ pickupId }: { pickupId: string }) {
  const router = useRouter()

  async function handleAssign() {
    const res = await fetch("/api/drivers/assign", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ pickupId }),
    })

    if (res.ok) {
      router.push(`/dashboard/logistics/${pickupId}`)
    } else {
      const error = await res.json()
      alert("Failed to assign driver: " + error.message)
    }
  }

  return (
    <button
      onClick={handleAssign}
      className="bg-orange-500 text-white px-3 py-1 rounded hover:bg-orange-600"
    >
      Accept
    </button>
  )
}
