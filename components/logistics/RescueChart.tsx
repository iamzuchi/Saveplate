import React from 'react'
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts'
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card'

const RescueChart = () => {
  const data = [
    { date: "Mon", meals: 500 },
    { date: "Tue", meals: 1200 },
    { date: "Wed", meals: 800 },
    { date: "Thu", meals: 1500 },
    { date: "Fri", meals: 900 },
    { date: "Sat", meals: 1100 },
    { date: "Sun", meals: 1300 },
    ]

  return (
    <Card>
  <CardHeader><CardTitle>Driver Impact Overview</CardTitle></CardHeader>
  <CardContent>
    <ResponsiveContainer width="100%" height={200}>
      <LineChart data={data}>
        <XAxis dataKey="date" />
        <YAxis />
        <Tooltip />
        <Line type="monotone" dataKey="meals" stroke="#f97316" strokeWidth={2} />
      </LineChart>
    </ResponsiveContainer>
  </CardContent>
</Card>
  )
}

export default RescueChart