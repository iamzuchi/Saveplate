// components/logistics/sections/StatsCardsSection.tsx
"use client"

import { Card, CardContent } from "@/components/ui/card"
import { motion } from "framer-motion"
import {
  Truck,
  DollarSign,
  Gift,
  Clock,
  Inbox,
  CreditCard,
  Map,
} from "lucide-react"
import { getDriverStats, getDonorStats, getReceiverStats } from "@/lib/logistics/stats"

export interface StatsCardsSectionProps {
  sessionRole: string
  roleData: {
    driver?: any
    donor?: any
    receiver?: any
  }
}

export function StatsCardsSection({ sessionRole, roleData }: StatsCardsSectionProps) {
  console.log("StatsCardsSection roleData:", roleData.driver)
  const cards = []

  if (sessionRole === "DRIVER" && roleData.driver) {
    const { assigned = 0, totalEarnings = 0 } = getDriverStats(roleData.driver || {})
    cards.push({
      label: "Assigned Pickups",
      value: assigned,
      icon: <Truck className="w-5 h-5 text-orange-500" />,
    })
    cards.push({
      label: "Total Earnings",
      value: `₦${totalEarnings.toFixed(2)}`,
      icon: <DollarSign className="w-5 h-5 text-orange-500" />,
    })
    cards.push({ label: "Distance Covered", value: "0 km", icon: <Map className="w-5 h-5 text-orange-500" /> })
  }
  

  if (sessionRole === "DONOR" && roleData.donor) {
    const { total, expired } = getDonorStats(roleData.donor || {})
    cards.push({
      label: "Total Donations",
      value: total,
      icon: <Gift className="w-5 h-5 text-orange-500" />,
    })
    cards.push({
      label: "Expired",
      value: expired,
      icon: <Clock className="w-5 h-5 text-orange-500" />,
    })
  }

  if (sessionRole === "RECEIVER" && roleData.receiver) {
    const { receivedCount, amountSpent } = getReceiverStats(roleData.receiver || {})
    cards.push({
      label: "Received Pickups",
      value: receivedCount,
      icon: <Inbox className="w-5 h-5 text-orange-500" />,
    })
    cards.push({
      label: "Amount Spent",
      value: `₦${amountSpent.toFixed(2)}`,
      icon: <CreditCard className="w-5 h-5 text-orange-500" />,
    })
  }
  // if (cards.length === 0) return null;
  
  
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {cards.map((card, idx) => (
        <motion.div
          key={idx}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: idx * 0.1 }}
        >
          <Card className="rounded-2xl shadow-md border-orange-100 hover:shadow-orange-300 transition duration-300">
            <CardContent className="p-6 text-center space-y-2">
              <div className="flex justify-center">{card.icon}</div>
              <p className="text-sm text-muted-foreground">{card.label}</p>
              <p className="text-2xl font-semibold text-orange-600">{card.value}</p>
            </CardContent>
          </Card>
        </motion.div>
      ))}
    </div>
  )
}
