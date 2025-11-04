'use client'

import React, { useEffect, useState } from 'react'

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ResponsiveContainer, LineChart, Line } from "recharts"
import { Utensils, Users, MapPin, Search, Bell, User, Package } from "lucide-react"
import axios from 'axios'
import { toast } from 'sonner'

const foodDonationData = [
  { month: "Jan", value: 4200 },
  { month: "Mar", value: 4800 },
  { month: "May", value: 4600 },
  { month: "Jul", value: 5200 }, 
]

// const recentActivities = [
//   {
//     donor: "OP Vine",
//     item: "20kg of vegetables",
//     date: "24 07 2024",
//     status: "Completed",
//   },
//   {
//     donor: "OP Vine",
//     item: "10 loaves of breads",
//     date: "",
//     status: "Completed",
//   },
//   {
//     donor: "Community farm",
//     item: "15kg Of fruits",
//     date: "24 07 2024",
//     status: "Completed",
//   },
//   {
//     donor: "Community farm",
//     item: "3 bags Of apples",
//     date: "",
//     status: "Completed",
//   },
// ]

// const deliveryTracking = [
//   {
//     recipient: "To Hope Shelter",
//     items: "Vegetables and Bread",
//     eta: "E.T.A - 20 mins",
//     status: "Enroute",
//   },
//   {
//     recipient: "To Eple Orphanage home",
//     items: "Vegetables and Fruits",
//     eta: "E.T.A - Today",
//     status: "Pending",
//   },
//   {
//     recipient: "To Community kitchen home",
//     items: "cooked meal",
//     eta: "E.T.A - 2 hours ago",
//     status: "Delivered",
//   },
// ]

const Receiverdash = async() => {
  const [donationStats, setDonationStats] = useState<any>(null)
  const [recentActivities, setRecentActivities] = useState<any[]>([])
  const [deliveryTracking, setDeliveryTracking] = useState<any[]>([])

  // Fetch the data
   const fetchDashboardData = async () => {
    try {
      const res = await axios.get("/api/dashboard/receiver")
      setDonationStats(res.data.donationsStats)
      setRecentActivities(res.data.recentActivities)
      setDeliveryTracking(res.data.deliveryTracking)
    } catch (error) {
      console.error("Error fetching dashboard data:", error)
      toast.error("Failed to fetch dashboard data.")
    }
  }

  useEffect(() => {
    fetchDashboardData()
    const interval = setInterval(fetchDashboardData, 30000) // Polling to fetch data every 30 seconds
    return () => clearInterval(interval)
  }, [])

  return (
    <div>
        <main className="p-6">
        <h1 className="text-2xl font-bold text-foreground mb-6">Overview</h1>

        {/* Top Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
          {/* Total Meals Served */}
          <Card className="bg-gradient-to-r from-orange-100 to-orange-50 border-orange-200">
            <CardContent className="p-6">
              <div className="flex items-center space-x-4">
                <div className="p-3 bg-orange-200 rounded-lg">
                  <Utensils className="h-8 w-8 text-orange-600" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Total meal Served</p>
                  <p className="text-3xl font-bold text-foreground">{donationStats?.totalMeals}M+</p>
                  <p className="text-xs text-muted-foreground">Since Launch</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Total Deliveries */}
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Total Deliveries</p>
                  <p className="text-3xl font-bold text-foreground">{donationStats?.totalDeliveries}</p>
                  <p className="text-xs text-green-600">+10% last 30 days</p>
                </div>
                <Package className="h-8 w-8 text-muted-foreground" />
              </div>
            </CardContent>
          </Card>

          {/* Food Donation Over Time */}
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Food donation over time</CardTitle>
              <p className="text-xs text-muted-foreground">Monthly volume of donation to save a plate</p>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={80}>
                <LineChart data={foodDonationData}>
                  <Line
                    type="monotone"
                    dataKey="value"
                    stroke="#f97316"
                    strokeWidth={2}
                    dot={{ fill: "#f97316", strokeWidth: 2, r: 3 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        {/* Second Row Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <Card className="bg-gradient-to-r from-green-100 to-green-50 border-green-200">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Active Donors</p>
                  <p className="text-3xl font-bold text-foreground">{donationStats.donor.length}</p>
                  <p className="text-xs text-green-600">+10% last 30 days</p>
                </div>
                <Users className="h-8 w-8 text-green-600" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-r from-teal-100 to-teal-50 border-teal-200">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Active Receivers</p>
                  <p className="text-3xl font-bold text-foreground">972</p>
                  <p className="text-xs text-green-600">+5% last 30 days</p>
                </div>
                <MapPin className="h-8 w-8 text-teal-600" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Bottom Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Food Reduction Progress */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Food Reduction Progress</CardTitle>
              <p className="text-sm text-muted-foreground">Percentage reduction in food wastage</p>
            </CardHeader>
            <CardContent className="flex items-center justify-center">
              <div className="relative w-32 h-32">
                <svg className="w-32 h-32 transform -rotate-90" viewBox="0 0 100 100">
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
                  <span className="text-3xl font-bold text-orange-600">85%</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Recent Donation Activity */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Recent Donation Activity</CardTitle>
              <p className="text-sm text-muted-foreground">Recent contributions in the last hour</p>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {recentActivities.map((activity, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <div className="flex-1">
                      <p className="text-sm font-medium">
                        {activity.donor} donated {activity.item}
                      </p>
                      {activity.date && <p className="text-xs text-muted-foreground">{activity.date}</p>}
                    </div>
                    <Badge variant="secondary" className="bg-green-100 text-green-700">
                      {activity.status}
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Delivery Status Tracker */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Delivery Status Tracker</CardTitle>
              <p className="text-sm text-muted-foreground">Real time tracking about active delivery</p>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {deliveryTracking.map((delivery, index) => (
                  <div key={index} className="space-y-1">
                    <div className="flex items-center justify-between">
                      <p className="text-sm font-medium">{delivery.recipient}</p>
                      <Badge
                        variant="secondary"
                        className={
                          delivery.status === "Enroute"
                            ? "bg-blue-100 text-blue-700"
                            : delivery.status === "Pending"
                              ? "bg-yellow-100 text-yellow-700"
                              : "bg-green-100 text-green-700"
                        }
                      >
                        {delivery.status}
                      </Badge>
                    </div>
                    <p className="text-xs text-muted-foreground">{delivery.items}</p>
                    <p className="text-xs text-muted-foreground">{delivery.eta}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}

export default Receiverdash 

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

export default function recieverdashboard({ userId }: { userId: string }) {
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
      {/* Overview Section - 4 Cards in 2x2 Grid */}
      <h1 className="text-2xl font-bold text-foreground mb-6">Overview</h1>
      <div className="grid grid-cols-2 gap-6 mb-8">
        {/* Card 1: Total meal Served - Top Left */}
        <Card className="bg-[#FAE5D3] border-[#F5CBA7]">
          <CardContent className="p-6">
            <div className="flex items-center space-x-4">
              <div className="p-3 bg-orange-200 rounded-lg">
                <Utensils className="h-8 w-8 text-orange-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-1">Total meal Served</p>
                <p className="text-3xl font-bold text-gray-900">{loading ? "..." : formatNumber(data?.stats.totalMealsServed || 0)}</p>
                <p className="text-xs text-gray-500 mt-1">Since Launch</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Card 2: Total Deliveries - Top Right */}
        <Card className="bg-[#FAE5D3] border-[#F5CBA7]">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Total Deliveries</p>
                <p className="text-3xl font-bold text-gray-900">{loading ? "..." : data?.stats.totalDeliveries.toLocaleString() || "0"}</p>
                <p className="text-xs text-green-600 mt-1">^ +15% (last 30 days)</p>
              </div>
              <div className="p-3 bg-orange-200 rounded-lg">
                <Truck className="h-8 w-8 text-orange-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Card 3: Total Requests Made - Bottom Left */}
        <Card className="bg-white border border-gray-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Total Requests Made</p>
                <p className="text-3xl font-bold text-gray-900">{loading ? "..." : data?.stats.totalRequestsMade.toLocaleString() || "0"}</p>
                <p className="text-xs text-green-600 mt-1">^ +12% (last 30 days)</p>
              </div>
              <div className="p-3 bg-gray-100 rounded-lg">
                <Users className="h-8 w-8 text-gray-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Card 4: Pending Request - Bottom Right */}
        <Card className="bg-[#D5F4E6] border-[#A8E6CF]">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Pending Request</p>
                <p className="text-3xl font-bold text-gray-900">{loading ? "..." : data?.stats.pendingRequests.toLocaleString() || "0"}</p>
                <p className="text-xs text-green-600 mt-1">^ +8% (last 30 days)</p>
              </div>
              <div className="p-3 bg-green-200 rounded-lg">
                <MapPin className="h-8 w-8 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Lower Section - 4 Cards in 2x2 Grid */}
      <div className="grid grid-cols-2 gap-6">
        {/* Card 5: Food Reduction Progress - Bottom Left */}
        <Card className="bg-white border border-gray-200">
          <CardHeader>
            <CardTitle className="text-lg font-semibold">Food Reduction Progress</CardTitle>
          </CardHeader>
          <CardContent className="flex items-center justify-center py-8">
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

        {/* Card 6: Recent Donation Activity - Middle Left */}
        <Card className="bg-white border border-gray-200">
          <CardHeader>
            <CardTitle className="text-lg font-semibold">Recent Donation Activity</CardTitle>
            <CardDescription className="text-sm text-gray-600">Latest contribution to Save a Plate</CardDescription>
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
                  <div key={index} className="flex items-center justify-between py-2">
                    <div className="flex-1">
                      <p className="text-sm font-medium text-gray-900">
                        {activity.donor} donated {activity.item}
                      </p>
                      {activity.date && <p className="text-xs text-gray-500 mt-1">({activity.date})</p>}
                    </div>
                    <Button variant="outline" size="sm" className="bg-green-50 text-green-700 border-green-200 hover:bg-green-100 whitespace-nowrap ml-4">
                      {activity.status}
                    </Button>
                  </div>
                ))
              ) : (
                <div className="text-sm text-gray-500">No recent donations</div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Card 7: Food donation over time - Middle Right */}
        <Card className="bg-white border border-gray-200">
          <CardHeader>
            <CardTitle className="text-lg font-semibold">Food donation over time</CardTitle>
            <CardDescription className="text-sm text-gray-600">Monthly volume of donation to save a plate</CardDescription>
          </CardHeader>
          <CardContent>
            {loading ? (
              <Skeleton className="h-64 w-full" />
            ) : (
              <ResponsiveContainer width="100%" height={250}>
                <LineChart data={foodDonationData}>
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Line
                    type="monotone"
                    dataKey="value"
                    stroke="#f97316"
                    strokeWidth={3}
                    dot={{ fill: "#f97316", strokeWidth: 2, r: 4 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            )}
          </CardContent>
        </Card>

        {/* Card 8: Delivery Status Tracker - Bottom Right */}
        <Card className="bg-white border border-gray-200">
          <CardHeader>
            <CardTitle className="text-lg font-semibold">Delivery Status Tracker</CardTitle>
            <CardDescription className="text-sm text-gray-600">Real time update about active delivery</CardDescription>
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
                      <p className="text-sm font-medium text-gray-900">{delivery.recipient} ({delivery.items})</p>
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
                    <p className="text-xs text-gray-500">{delivery.eta}</p>
                  </div>
                ))
              ) : (
                <div className="text-sm text-gray-500">No active deliveries</div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
