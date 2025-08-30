"use client"



import { DonationCard } from "@/components/donation/get-donation-card"
import { MakeDonationDialog } from "@/components/donation/make-donation-dialog"
import MapView from "@/components/Map"
// import MapComponent from "@/components/Map"
// import { Button } from "@/components/ui/button"
import { useSession } from "next-auth/react"

export default function MarketplacePage() {
  const { data: session } = useSession()
  return (
    <div className="p-4">
        <div className="flex justify-between items-center mb-6">
            <h1 className="text-2xl font-bold">Marketplace</h1>
            
              <MakeDonationDialog disabled={session?.user.role !== "DONOR"} />
        </div>

        {/* Map + Donation Cards go here */}
      
        <MapView />

        <div className="mt-8">
          <DonationCard />
        </div>
        </div>
  )
}
