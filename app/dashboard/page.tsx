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
    <div className="min-h-screen bg-[#FFFAF5]">
      <main className="p-6">
        {roleLower === "donor" && <DonorDashboard userId={userId} />}
        {roleLower === "driver" && <DriverDashboard />}
        {roleLower === "receiver" && <ReceiverDashboard />}
        {/* {roleLower === "receiver" && <Receiverdash />} */}
      </main>
    </div>
  )
}
