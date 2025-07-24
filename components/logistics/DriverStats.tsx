"use client"

import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { ChartNoAxesCombined, TruckIcon } from "lucide-react"

export default function DriverStats() {
  return (
    <div className="flex flex-wrap justify-center gap-6">
      <Card className="w-full sm:w-[250px]">
        <CardHeader className="flex items-center gap-2">
          <TruckIcon className="text-orange-500 w-5 h-5" />
          <CardTitle className="text-orange-500">Total Food Pickups</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-2xl font-bold">4,425</p>
        </CardContent>
      </Card>

      <Card className="w-full sm:w-[250px]">
        <CardHeader className="flex items-center gap-2">
          <ChartNoAxesCombined className="text-orange-500 w-5 h-5" />
          <CardTitle className="text-orange-500">Active Drivers</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-2xl font-bold">134</p>
        </CardContent>
      </Card>

      <Card className="w-full sm:w-[250px]">
        <CardHeader className="flex items-center gap-2">
          <TruckIcon className="text-orange-500 w-5 h-5" />
          <CardTitle className="text-orange-500">Meals Delivered</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-2xl font-bold">2562</p>
        </CardContent>
      </Card>
    </div>
  );
}


