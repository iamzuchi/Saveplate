// components/dashboards/donor/DonorDashboard.tsx
"use client"

import { useEffect, useState } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Utensils, Truck, Users, MapPin } from "lucide-react"
import dynamic from "next/dynamic"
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

export default function DonorDashboard({ userId }: { userId: string }) {
  const [data, setData] = useState<DashboardData | null>(null)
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
          recentDonations: response.recentDonations || [],
          deliveryTracking: response.deliveryTracking || [],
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
          recentDonations: [],
          deliveryTracking: [],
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
    <div>
      {/* Overview Section */}
      <h1 className="text-2xl font-bold text-foreground mb-6">Overview</h1>
      {/* Top grid exactly like design: 3 columns, first card spans 2 cols */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {/* Total meal Served (spans 2 columns) */}
        <Card className="bg-gradient-to-r from-orange-100 to-orange-50 border-orange-200 md:col-span-2">
          <CardContent className="p-6">
            <div className="flex items-center space-x-4">
              <div className="p-3 bg-orange-200 rounded-lg">
                <Utensils className="h-8 w-8 text-orange-600" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-1">Total meal Served</p>
                <p className="text-3xl font-bold text-foreground">{loading ? "..." : formatNumber(data?.stats.totalMealsServed || 0)}</p>
                <p className="text-xs text-muted-foreground">Since Launch</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Total Deliveries (right column) */}
        <Card className="bg-yellow-50 border border-yellow-100">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Total Deliveries</p>
                <p className="text-3xl font-bold text-foreground">{loading ? "..." : data?.stats.totalDeliveries.toLocaleString() || "0"}</p>
                <p className="text-xs text-green-600">^ 15% (last 30 days)</p>
              </div>
              <div className="p-3 bg-yellow-200 rounded-lg">
                <Truck className="h-8 w-8 text-yellow-700" />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Total Requests Made (row below, col 1) */}
        <Card className="bg-white border border-gray-200 md:col-span-1">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Total Requests Made</p>
                <p className="text-3xl font-bold text-foreground">{loading ? "..." : data?.stats.totalRequestsMade.toLocaleString() || "0"}</p>
                <p className="text-xs text-green-600">^ 12% (last 30 days)</p>
              </div>
              <div className="p-3 bg-gray-100 rounded-lg">
                <Users className="h-8 w-8 text-gray-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Pending Request (row below, col 2) */}
        <Card className="bg-green-50 border border-green-100 md:col-span-1">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Pending Request</p>
                <p className="text-3xl font-bold text-foreground">{loading ? "..." : data?.stats.pendingRequests.toLocaleString() || "0"}</p>
                <p className="text-xs text-green-600">^ 8% (last 30 days)</p>
              </div>
              <div className="p-3 bg-green-200 rounded-lg">
                <MapPin className="h-8 w-8 text-green-700" />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Food donation over time (under deliveries, col 3) */}
        <Card className="bg-white border border-gray-200 md:col-span-1">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Food donation over time</CardTitle>
            <CardDescription className="text-xs">Monthly volume of donation to save a plate</CardDescription>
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
        <Card className="bg-white border border-gray-200">
          <CardHeader>
            <CardTitle className="text-lg">Food Reduction Progress</CardTitle>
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
        <Card className="bg-white border border-gray-200">
          <CardHeader>
            <CardTitle className="text-lg">Recent Donation Activity</CardTitle>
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
                  <div key={index} className="flex items-center justify-between">
                    <div className="flex-1">
                      <p className="text-sm font-medium">
                        {activity.donor} donated {activity.item}
                      </p>
                      {activity.date && <p className="text-xs text-muted-foreground mt-1">{activity.date}</p>}
                    </div>
                    <Button variant="outline" size="sm" className="bg-green-50 text-green-700 border-green-200 hover:bg-green-100 whitespace-nowrap">
                      {activity.status}
                    </Button>
                  </div>
                ))
              ) : (
                <div className="text-sm text-muted-foreground">No recent donations</div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Recent Donation Activity sits in middle column, Delivery tracker at right (kept below) */}

        {/* Delivery Status Tracker */}
        <Card className="bg-white border border-gray-200">
          <CardHeader>
            <CardTitle className="text-lg">Delivery Status Tracker</CardTitle>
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
                      <p className="text-sm font-medium">{delivery.recipient} ({delivery.items})</p>
                      <Badge
                        variant="secondary"
                        className={
                          delivery.status === "Enroute"
                            ? "bg-blue-100 text-blue-700 border-blue-200"
                            : delivery.status === "Delivered"
                            ? "bg-green-100 text-green-700 border-green-200"
                            : "bg-orange-100 text-orange-700 border-orange-200"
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
