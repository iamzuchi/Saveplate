// components/ui/StatCard.tsx
"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card" 

export default function StatCard({ title, value, icon: Icon, color, trend }: any) {
  return (
    <Card className="bg-orange-100 border border-orange-200">
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-sm font-medium text-gray-700">{title}</CardTitle>
        <Icon className={`h-5 w-5 ${color}`} />
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold text-gray-900">{value}</div>
        <p className="text-xs">
          <span
            className={
              trend.startsWith("+")
                ? "text-green-600"
                : trend.startsWith("-")
                ? "text-red-600"
                : "text-yellow-600"
            }
          >
            {trend}
          </span>{" "}
          from last month
        </p>
      </CardContent>
    </Card>
  )
}
