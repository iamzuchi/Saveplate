// components/dashboards/donor/DonorDashboard.tsx
"use client"

import { useEffect, useState } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Utensils, Truck, Users, MapPin } from "lucide-react"
import dynamic from "next/dynamic"
import Image from "next/image"
import { Skeleton } from "@/components/ui/skeleton"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

const ResponsiveContainer = dynamic(() => import("recharts").then(m => m.ResponsiveContainer), { ssr: false })
const LineChart = dynamic(() => import("recharts").then(m => m.LineChart), { ssr: false })
const Line = dynamic(() => import("recharts").then(m => m.Line), { ssr: false })
const XAxis = dynamic(() => import("recharts").then(m => m.XAxis), { ssr: false })
const YAxis = dynamic(() => import("recharts").then(m => m.YAxis), { ssr: false })
const Tooltip = dynamic(() => import("recharts").then(m => m.Tooltip), { ssr: false })

type DashboardData = {
  stats: {
    totalMealsServed: number
    totalDeliveries: number
    totalRequestsMade: number
    pendingRequests: number
  }
  recentDonations: Array<{
    donor: string
    item: string
    date: string
    status: string
  }>
  deliveryTracking: Array<{
    recipient: string
    items: string
    eta: string
    status: string
  }>
}

// Sample data for food donation over time (Jan-Jul)
const foodDonationData = [
  { month: "Jan", value: 4200 },
  { month: "Feb", value: 4500 },
  { month: "Mar", value: 4800 },
  { month: "Apr", value: 4700 },
  { month: "May", value: 4500 },
  { month: "Jun", value: 4900 },
  { month: "Jul", value: 5200 },
]

// Mock data matching the image
const mockRecentDonations = [
  {
    donor: "OP Vine",
    item: "20kg of vegetables",
    date: "24-07-2024",
    status: "Completed",
  },
  {
    donor: "OP Vine",
    item: "10 loaves of breads",
    date: "24-07-2024",
    status: "Completed",
  },
  {
    donor: "Community farm",
    item: "15kg Of fruits",
    date: "24-07-2024",
    status: "Completed",
  },
  {
    donor: "Community farm",
    item: "3 bags Of apples",
    date: "25-11-2025",
    status: "Completed",
  },
]

const mockDeliveryTracking = [
  {
    recipient: "To Hope Shelter",
    items: "Vegetables and Bread",
    eta: "E.T.A: 30 mins",
    status: "Enroute",
  },
  {
    recipient: "To Ejide Orphanage home",
    items: "Vegetables and fruits",
    eta: "E.T.A: Today",
    status: "Pending",
  },
  {
    recipient: "To Community kitchen home",
    items: "cooked meal",
    eta: "E.T.A: 2 hours ago",
    status: "Delivered",
  },
]

export default function DonorDashboard({ userId }: { userId: string }) {
  const [data, setData] = useState<DashboardData>({
    stats: {
      totalMealsServed: 12500000,
      totalDeliveries: 10072,
      totalRequestsMade: 1872,
      pendingRequests: 972,
    },
    recentDonations: mockRecentDonations,
    deliveryTracking: mockDeliveryTracking,
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchData() {
      try {
        const res = await fetch(`/api/dashboard/donor?donorId=${userId}`)
        if (!res.ok) throw new Error("Failed to fetch dashboard data")
        const response = await res.json()
        setData({
          stats: response.stats || {
            totalMealsServed: 12500000,
            totalDeliveries: 10072,
            totalRequestsMade: 1872,
            pendingRequests: 972,
          },
          recentDonations: (response.recentDonations && response.recentDonations.length > 0) 
            ? response.recentDonations 
            : mockRecentDonations,
          deliveryTracking: (response.deliveryTracking && response.deliveryTracking.length > 0)
            ? response.deliveryTracking
            : mockDeliveryTracking,
        })
    } catch (err) {
        console.error(err)
        // Use default data if fetch fails
        setData({
          stats: {
            totalMealsServed: 12500000,
            totalDeliveries: 10072,
            totalRequestsMade: 1872,
            pendingRequests: 972,
          },
          recentDonations: mockRecentDonations,
          deliveryTracking: mockDeliveryTracking,
        })
    } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [userId])

  const formatNumber = (num: number) => {
    if (num >= 1000000) {
      return `${(num / 1000000).toFixed(1)}M+`
    }
    if (num >= 1000) {
      return num.toLocaleString()
    }
    return num.toString()
  }

  return (
    <div className="bg-[#FFFAF5]">
      {/* Overview Section */}
      <h1 className="text-3xl font-bold text-[#121212] mb-6">Overview</h1>
      {/* Top grid exactly like design: 3 columns, first card spans 2 cols */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {/* Total meal Served (spans 2 columns) */}
        <Card className="bg-[#FFEACC] border-none shadow-none md:col-span-2">
          <CardContent className="p-6">
            <div className="flex items-center space-x-10">
             <Image src="uten.svg" alt="Utensils" width={50} height={50} />
             
              <div>
                <p className=" text-xl text-muted-foreground mb-2 pl-2">Total meal Served</p>
                <p className="text-5xl font-bold text-[#121212] mb-2">{loading ? "..." : formatNumber(data?.stats.totalMealsServed || 0)}</p>
                <p className="text-xl   text-muted-foreground pl-2">Since Launch</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Total Deliveries (right column) */}
        <Card className="bg-[#FFFFE0] border-none shadow-none">
          <CardContent className="p-6">
            <div className="flex items-center justify-between ">
              <div className="space-y-4">
                <p className="text-lg text-muted-foreground mb-1">Total Deliveries</p>
                <p className="text-4xl font-bold text-[#121212]">{loading ? "..." : data?.stats.totalDeliveries.toLocaleString() || "0"}</p>
                <p className="text-sm text-green-600">^ 15% (last 30 days)</p>
              </div>
             <Image src="truck.svg" alt="Truck" width={50} height={50} />
            </div>
          </CardContent>
        </Card>

        {/* Total Requests Made (row below, col 1) */}
        <Card className="bg-[#FFF4E5] border-none shadow-none md:col-span-1">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div className="space-y-4">
                <p className="text-xl text-muted-foreground mb-1">Total Requests Made</p>
                <p className="text-4xl font-bold text-[#121212]">{loading ? "..." : data?.stats.totalRequestsMade.toLocaleString() || "0"}</p>
                <p className="text-sm text-green-600">^ 12% (last 30 days)</p>
              </div>
              <Image src="user.svg" alt="User" width={50} height={50} />
            </div>
          </CardContent>
        </Card>

        {/* Pending Request (row below, col 2) */}
        <Card className="bg-[#E2FFEE] border-none shadow-none md:col-span-1">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
            <div className="space-y-4">
                <p className="text-xl text-muted-foreground mb-1">Pending Request</p>
                <p className="text-4xl font-bold text-[#121212]">{loading ? "..." : data?.stats.pendingRequests.toLocaleString() || "0"}</p>
                <p className="text-sm text-green-600">^ 8% (last 30 days)</p>
              </div>
             <Image src="map.svg" alt="Map" width={50} height={50} />
            </div>
          </CardContent>
        </Card>

        {/* Food donation over time (under deliveries, col 3) */}
        <Card className="bg-white border-none shadow-none md:col-span-1">
          <CardHeader className="pb-2">
            <CardTitle className="text-2xl font-medium">Food donation over time</CardTitle>
            <CardDescription className="text-sm">Monthly volume of donation to save a plate</CardDescription>
          </CardHeader>
          <CardContent>
            {loading ? (
              <Skeleton className="h-24 w-full" />
            ) : (
              <ResponsiveContainer width="100%" height={100}>
                <LineChart data={foodDonationData}>
                  <XAxis dataKey="month" hide />
                  <YAxis hide />
                  <Tooltip />
                  <Line type="monotone" dataKey="value" stroke="#f97316" strokeWidth={2} dot={{ r: 3, fill: "#f97316" }} />
                </LineChart>
              </ResponsiveContainer>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Lower Section - 3 Cards across */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Food Reduction Progress */}
        <Card className="bg-white border-none shadow-none">
          <CardHeader>
            <CardTitle className="text-2xl">Food Reduction Progress</CardTitle>
          </CardHeader>
          <CardContent className="flex items-center justify-center">
            <div className="relative w-40 h-40">
              <svg className="w-40 h-40 transform -rotate-90" viewBox="0 0 100 100">
                <circle cx="50" cy="50" r="40" stroke="#f3f4f6" strokeWidth="8" fill="none" />
                <circle
                  cx="50"
                  cy="50"
                  r="40"
                  stroke="#f97316"
                  strokeWidth="8"
                  fill="none"
                  strokeDasharray={`${85 * 2.51} ${(100 - 85) * 2.51}`}
                  strokeLinecap="round"
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-4xl font-bold text-orange-600">85%</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Recent Donation Activity */}
        <Card className="bg-white border-none shadow-none">
          <CardHeader>
            <CardTitle className="text-2xl">Recent Donation Activity</CardTitle>
            <CardDescription>Latest contribution to Save a Plate</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
            {loading ? (
                <div className="space-y-3">
                  {[1, 2, 3, 4].map((i) => (
                    <Skeleton key={i} className="h-16 w-full" />
                  ))}
                </div>
              ) : data?.recentDonations.length ? (
                data.recentDonations.map((activity, index) => (
                  <div key={index} className="flex items-center justify-between pb-3 border-b last:border-b-0 last:pb-0">
                    <div className="flex-1">
                      <p className="text-lg font-normal text-[#121212]">
                        {activity.donor} donated {activity.item}
                      </p>
                      {activity.date && <p className="text-sm text-muted-foreground mt-1">{activity.date}</p>}
                    </div>
                    <Badge
                        variant="secondary"
                        className={
                          activity.status === "Completed"
                            ? "bg-[#ECF4EF] text-[#055523] border-none rounded-xl px-4 py-2"
                            : activity.status === "Delivered" 
                            ? "bg-[#ECF4EF] text-[#055523] border-none rounded-xl px-4 py-2"
                            : "bg-[#FEFAEB] text-[#F7931E] border-none rounded-xl px-4 py-2"
                        }
                      >
                        {activity.status}
                      </Badge>
                  </div>
                ))
              ) : (
                <div className="text-sm text-muted-foreground">No recent donations</div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Delivery Status Tracker */}
        <Card className="bg-white border-none shadow-none">
          <CardHeader>
            <CardTitle className="text-2xl">Delivery Status Tracker</CardTitle>
            <CardDescription>Real time update about active delivery</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {loading ? (
                <div className="space-y-3">
                  {[1, 2, 3].map((i) => (
                    <Skeleton key={i} className="h-20 w-full" />
                  ))}
                </div>
              ) : data?.deliveryTracking.length ? (
                data.deliveryTracking.map((delivery, index) => (
                  <div key={index} className="space-y-1 pb-3 border-b last:border-b-0 last:pb-0">
                    <div className="flex items-center justify-between">
                      <p className="text-lg font-normaltext-[#121212]">{delivery.recipient} ({delivery.items})</p>
                      <Badge
                        variant="secondary"
                        className={
                          delivery.status === "Enroute"
                            ? "bg-[#CED5FD] text-[#091599] border-none rounded-xl px-4 py-2"
                            : delivery.status === "Delivered"
                            ? "bg-[#ECF4EF] text-[#055523] border-none rounded-xl px-4 py-2"
                            : "bg-[#FEFAEB] text-[#F7931E] border-none rounded-xl px-4 py-2"
                        }
                      >
                        {delivery.status}
                      </Badge>
                    </div>
                    <p className="text-xs text-muted-foreground">{delivery.eta}</p>
                  </div>
                ))
              ) : (
                <div className="text-sm text-muted-foreground">No active deliveries</div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
