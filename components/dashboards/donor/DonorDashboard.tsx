// components/dashboards/donor/DonorDashboard.tsx
"use client"

import { useEffect, useState } from "react"
import StatCard from "@/components/StatCard"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Package, Truck, MapPin, Star } from "lucide-react"
import dynamic from "next/dynamic"
import { set } from "date-fns"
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
const Cell = dynamic(() => import("recharts").then(m => m.Cell), { ssr: false })

type Donation = {
  id: string
  category: string
  createdAt: string
  ratings: { value: number }[]
  pickups: { status: string }[]
}

export default function DonorDashboard({ userId }: { userId: string }) {
  const [donations, setDonations] = useState<Donation[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
  async function fetchDonations() {
    try {
      const res = await fetch(`/api/dashboard/donor?donorId=${userId}`);
      if (!res.ok) throw new Error("Failed to fetch donations");
      const data = await res.json();
      setDonations(data.donations);
    } catch (err) {
      console.error(err);
    } finally {
      // Any cleanup or final actions can be performed here
      setLoading(false);
    }
  }
  fetchDonations();
}, [userId]);

  // ----- Metrics -----
  const totalDonations = donations.length
  const avgRating =
    donations.flatMap((d) => d.ratings.map((r) => r.value)).reduce((a, b) => a + b, 0) /
      (donations.flatMap((d) => d.ratings).length || 1)

  const itemsPickedUp = donations.flatMap((d) => d.pickups).filter((p) => p.status === "Picked" || p.status === "Delivered").length
  const activeListings = donations.filter((d) => new Date(d.createdAt) > new Date(Date.now() - 30 * 24 * 60 * 60 * 1000)).length

  const metrics = [
    { title: "Total Donations", value: totalDonations, icon: Package, trend: "+12%", color: "text-green-600" },
    { title: "Average Rating", value: avgRating.toFixed(1), icon: Star, trend: "+0.2", color: "text-yellow-600" },
    { title: "Items Picked Up", value: itemsPickedUp, icon: Truck, trend: "+8%", color: "text-green-600" },
    { title: "Active Listings", value: activeListings, icon: MapPin, trend: "+3", color: "text-purple-600" },
  ]

  // ----- Charts -----
  // Bar chart: categories
  const donationData = Object.values(
    donations.reduce((acc: any, d) => {
      acc[d.category] = acc[d.category] || { category: d.category, count: 0 }
      acc[d.category].count++
      return acc
    }, {})
  )

  // Line chart: monthly donations
  const monthlyTrends = Object.values(
    donations.reduce((acc: any, d) => {
      const month = new Date(d.createdAt).toLocaleString("default", { month: "short" })
      acc[month] = acc[month] || { month, donations: 0 }
      acc[month].donations++
      return acc
    }, {})
  )

  return (
    <div>
      {/* Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
         {loading
          ? Array.from({ length: 4 }).map((_, i) => (
              <Card key={i} className="p-4">
                <Skeleton className="h-6 w-3/4 mb-2" />
                <Skeleton className="h-8 w-full" />
              </Card>
            ))
          : metrics.map((m, i) => <StatCard key={i} {...m} />)}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* Bar Chart */}
        <Card>
          <CardHeader>
            <CardTitle>Donation Categories</CardTitle>
            <CardDescription>Breakdown of your donations by category</CardDescription>
          </CardHeader>
          <CardContent>
            {loading ? (
              <Skeleton className="h-72 w-full" />
            ) : (
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={donationData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="category" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="count" fill="#f97316" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Monthly Donation Trends</CardTitle>
            <CardDescription>Your activity over time</CardDescription>
          </CardHeader>
          <CardContent>
            {loading ? (
              <Skeleton className="h-72 w-full" />
            ) : (
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={monthlyTrends}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Line type="monotone" dataKey="donations" stroke="#f97316" strokeWidth={3} dot />
                </LineChart>
              </ResponsiveContainer>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
