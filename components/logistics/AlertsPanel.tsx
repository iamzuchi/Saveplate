"use client"

import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { AlertCircle } from "lucide-react"

export default function AlertsPanel() {
  return (
    <Card>
      <CardHeader className="flex items-center gap-2">
        <AlertCircle className="text-destructive w-5 h-5" />
        <CardTitle className="text-destructive">Alerts</CardTitle>
      </CardHeader>
      <CardContent className="space-y-2">
        <p className="text-sm text-gray-600">• 1 delayed delivery</p>
        <p className="text-sm text-gray-600">• 2 urgent pickups pending</p>
      </CardContent>
    </Card>
  )
}
