// components/dashboards/driver/DriverDashboard.tsx
"use client"

import { useEffect, useState } from "react"
import dynamic from "next/dynamic"
import StatCard from "@/components/StatCard"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Truck, DollarSign, MapPin, TrendingUp } from "lucide-react"
import { Skeleton } from "@/components/ui/skeleton"

// ✅ Dynamically import Recharts
const ResponsiveContainer = dynamic(() => import("recharts").then(m => m.ResponsiveContainer), { ssr: false })
const AreaChart = dynamic(() => import("recharts").then(m => m.AreaChart), { ssr: false })
const Area = dynamic(() => import("recharts").then(m => m.Area), { ssr: false })
const CartesianGrid = dynamic(() => import("recharts").then(m => m.CartesianGrid), { ssr: false })
const XAxis = dynamic(() => import("recharts").then(m => m.XAxis), { ssr: false })
const YAxis = dynamic(() => import("recharts").then(m => m.YAxis), { ssr: false })
const Tooltip = dynamic(() => import("recharts").then(m => m.Tooltip), { ssr: false })
const PieChart = dynamic(() => import("recharts").then(m => m.PieChart), { ssr: false })
const Pie = dynamic(() => import("recharts").then(m => m.Pie), { ssr: false })
const Cell = dynamic(() => import("recharts").then(m => m.Cell), { ssr: false })

type Pickup = {
  id: string
  status: string
  createdAt: string
  paymentAmount?: number
  distanceKm?: number
}

export default function DriverDashboard() {
  const [pickups, setPickups] = useState<Pickup[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchPickups() {
      try {
        const res = await fetch("/api/pickup")
        if (!res.ok) return
        const data = await res.json()
        setPickups(data.pickups)
      } catch (err) {
        console.error("Failed to fetch driver pickups:", err)
      } finally {
        setLoading(false)
      }
    }
    fetchPickups()
  }, [])

  // ----- Metrics -----
  const totalPickups = pickups.length
  const totalEarnings = pickups.reduce((sum, p) => sum + (p.paymentAmount || 0), 0)
  const avgDistance = pickups.length
    ? (pickups.reduce((sum, p) => sum + (p.distanceKm || 0), 0) / pickups.length).toFixed(1)
    : 0
  const completionRate = totalPickups
    ? Math.round((pickups.filter(p => p.status === "Delivered").length / totalPickups) * 100)
    : 0

  const metrics = [
    { title: "Total Pickups", value: totalPickups, icon: Truck, trend: "", color: "text-green-600" },
    { title: "Total Earnings", value: `₦${totalEarnings}`, icon: DollarSign, trend: "", color: "text-green-600" },
    { title: "Avg Distance", value: `${avgDistance} km`, icon: MapPin, trend: "", color: "text-blue-600" },
    { title: "Completion Rate", value: `${completionRate}%`, icon: TrendingUp, trend: "", color: "text-purple-600" },
  ]

  // ----- Charts -----
  const pickupStatusData = Object.values(
    pickups.reduce((acc: any, p) => {
      acc[p.status] = acc[p.status] || { status: p.status, count: 0, color: "#f59e0b" }
      acc[p.status].count++
      return acc
    }, {})
  )

  const monthlyTrends = Object.values(
    pickups.reduce((acc: any, p) => {
      const month = new Date(p.createdAt).toLocaleString("default", { month: "short" })
      acc[month] = acc[month] || { month, earnings: 0 }
      acc[month].earnings += p.paymentAmount || 0
      return acc
    }, {})
  )

  return (
    <div>
      {/* Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {loading ? (
          <>
            <Skeleton className="h-28 w-full rounded-xl" />
            <Skeleton className="h-28 w-full rounded-xl" />
            <Skeleton className="h-28 w-full rounded-xl" />
            <Skeleton className="h-28 w-full rounded-xl" />
          </>
        ) : (
          metrics.map((m, i) => <StatCard key={i} {...m} />)
        )}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {loading ? (
          <>
            <Skeleton className="h-[300px] w-full rounded-xl" />
            <Skeleton className="h-[300px] w-full rounded-xl" />
          </>
        ) : (
          <>
            {/* Pie Chart */}
            <Card>
              <CardHeader>
                <CardTitle>Pickup Status Distribution</CardTitle>
                <CardDescription>Current status of your pickups</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={pickupStatusData}
                      cx="50%" cy="50%"
                      outerRadius={100}
                      dataKey="count"
                      label={({ status, count }) => `${status}: ${count}`}
                    >
                      {pickupStatusData.map((entry: any, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color || "#f97316"} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Area Chart */}
            <Card>
              <CardHeader>
                <CardTitle>Monthly Earnings</CardTitle>
                <CardDescription>Your earnings trend over time</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <AreaChart data={monthlyTrends}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Area type="monotone" dataKey="earnings" stroke="#f97316" fill="#f97316" fillOpacity={0.3} />
                  </AreaChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </>
        )}
      </div>
    </div>
  )
}
