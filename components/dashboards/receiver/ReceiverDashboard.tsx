"use client"

import { useEffect, useState } from "react"
import StatCard from "@/components/StatCard"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Package, ThumbsUp, Clock } from "lucide-react"
import dynamic from "next/dynamic"
import { Skeleton } from "@/components/ui/skeleton"
const ResponsiveContainer = dynamic(() => import("recharts").then(m => m.ResponsiveContainer), { ssr: false })
const BarChart = dynamic(() => import("recharts").then(m => m.BarChart), { ssr: false })
const Bar = dynamic(() => import("recharts").then(m => m.Bar), { ssr: false })
const CartesianGrid = dynamic(() => import("recharts").then(m => m.CartesianGrid), { ssr: false })
const XAxis = dynamic(() => import("recharts").then(m => m.XAxis), { ssr: false })
const YAxis = dynamic(() => import("recharts").then(m => m.YAxis), { ssr: false })
const Tooltip = dynamic(() => import("recharts").then(m => m.Tooltip), { ssr: false })
const LineChart = dynamic(() => import("recharts").then(m => m.LineChart), { ssr: false })
const Line = dynamic(() => import("recharts").then(m => m.Line), { ssr: false })

type Pickup = {
  id: string
  status: string
  createdAt: string
  donation: { category: string }
}

export default function ReceiverDashboard() {
  const [pickups, setPickups] = useState<Pickup[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchPickups() {
      try {
        const res = await fetch("/api/pickup")
        if (!res.ok) return
        const data = await res.json()
        setPickups(data.pickups || [])
      } catch (err) {
        console.error("Failed to fetch receiver pickups:", err)
      } finally {
        setLoading(false)
      }
    }
    fetchPickups()
  }, [])

  // ----- Metrics -----
  const totalReceived = pickups.filter(p => p.status === "Delivered").length
  const pending = pickups.filter(p => p.status === "Pending" || p.status === "Assigned").length
  const satisfaction = "95%" // placeholder until ratings API available

  const metrics = [
    { title: "Total Donations Received", value: totalReceived, icon: Package, trend: "+10%", color: "text-green-600" },
    { title: "Pending Requests", value: pending, icon: Clock, trend: "+2%", color: "text-yellow-600" },
    { title: "Satisfaction Rate", value: satisfaction, icon: ThumbsUp, trend: "+1%", color: "text-blue-600" },
  ]

  // ----- Charts -----
  const categoryData = Object.values(
    pickups.reduce((acc: any, p) => {
      const cat = p.donation.category
      acc[cat] = acc[cat] || { category: cat, count: 0 }
      acc[cat].count++
      return acc
    }, {})
  )

  const monthlyTrends = Object.values(
    pickups.reduce((acc: any, p) => {
      const month = new Date(p.createdAt).toLocaleString("default", { month: "short" })
      acc[month] = acc[month] || { month, received: 0 }
      if (p.status === "Delivered") acc[month].received++
      return acc
    }, {})
  )

  return (
    <div>
      {/* Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
         {loading ? (
          <>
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
            {/* Bar Chart */}
            <Card>
              <CardHeader>
                <CardTitle>Donation Categories</CardTitle>
                <CardDescription>Types of items you’ve received</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={categoryData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="category" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="count" fill="#f97316" radius={[4, 4, 0, 0]} isAnimationActive />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Line Chart */}
            <Card>
              <CardHeader>
                <CardTitle>Monthly Received Donations</CardTitle>
                <CardDescription>Your history of received items</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={monthlyTrends}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Line type="monotone" dataKey="received" stroke="#f97316" strokeWidth={3} dot isAnimationActive />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </>
        )}
      </div>
    </div>
  )
}
