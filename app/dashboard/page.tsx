// app/dashboard/page.tsx
"use client"

import DonorDashboard from "@/components/dashboards/donor/DonorDashboard"
import DriverDashboard from "@/components/dashboards/driver/DriverDashboard"
import Receiverdash from "@/components/dashboards/receiver/Receiverdash"
import ReceiverDashboard from "@/components/dashboards/receiver/ReceiverDashboard"

import { useSession } from "next-auth/react"
import Link from "next/link"

export default function DashboardPage() {
  // const [role, setRole] = useState<"donor" | "driver" | "receiver">("donor")
  const { data: session } =  useSession()

  if (!session?.user) {
     return (
      <div className="flex flex-col items-center justify-center min-h-screen text-center">
        <p className="text-lg text-gray-700 mb-4">
          Please <Link href="/login" className="text-orange-600 underline">log in</Link> to view your dashboard.
        </p>
      </div>
    )
  }

  const { id: userId, role, name} = session.user
  const roleLower = session.user.role.toLowerCase()

  return (
    <div className="min-h-screen bg-orange-50">
      <header className="border-b bg-orange-100 px-6 py-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-orange-600">SavePlate Dashboard</h1>
        <p className="text-sm text-gray-700">
          Welcome, <span className="font-semibold">{name}</span> 👋
        </p>
      </header>

      <main className="container mx-auto px-6 py-8">
        {roleLower === "donor" && <DonorDashboard userId={userId} />}
        {roleLower === "driver" && <DriverDashboard />}
        {roleLower === "receiver" && <ReceiverDashboard />}
        {/* {roleLower === "receiver" && <Receiverdash />} */}
      </main>
    </div>
  )
}
