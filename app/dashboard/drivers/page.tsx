"use client"

import DriverCard from '@/components/drivers/driver-card'
import { SectionCards } from '@/components/drivers/logistics'
import PickupTable from '@/components/drivers/pickup-table'
import { Pickup, User } from '@prisma/client'
import React, { useEffect, useState } from 'react'

type ExtendedPickup = Pickup & {
  driver?: User | null
}

export default function logistics() {
  const [selectedDriver, setSelectedDriver] = useState<User | null>(null)

  useEffect(() => {
    const fetchPickups = async () => {
      try {
        const res = await fetch("/api/pickups")
        const data = await res.json()
        setSelectedDriver(data?.[0]?.driver || null)
      } catch (err) {
        console.error("Failed to fetch pickups:", err)
      }
    }

    fetchPickups()
  }, [])
  
  return (
     <div className="flex flex-1 flex-col">
          <div className="@container/main flex flex-1 flex-col gap-2">
            <div className="flex flex-col gap-4 py-4 md:gap-6 md:py-6">
              <SectionCards />
              <div className="w-full md:w-2/3 border border-black rounded p-4">
              <PickupTable />
            </div>

            {/* Driver Card */}
            <div className="w-full md:w-1/3">
              <DriverCard />
            </div>
          </div>
        </div>
      </div>
  )
}

