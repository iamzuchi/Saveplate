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