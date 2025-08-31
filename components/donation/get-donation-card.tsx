"use client"

import { Card, CardContent } from "@/components/ui/card"
import { useEffect, useState } from "react"
import axios from "axios"
import Image from "next/image"
import { Calendar, Clock, MapPin, Star } from "lucide-react"
import { useSession } from "next-auth/react"
import { Button } from "../ui/button"
import { toast } from "sonner"
import { format, formatDistanceToNow, parseISO } from "date-fns"

type Donation = {
  id: string
  title: string
  category: string
  image: string
  itemSize: string
  expiryDate: string
  donor: { restaurantName: string }
  pickupLat: number
  pickupLng: number
  ratings: { value: number }[]
}

export function DonationCard() {
  const [donations, setDonations] = useState<Donation[]>([])
  const [loading, setLoading] = useState(false)

  const { data: session } = useSession()

  const handlePickupRequest = async (donationId: string) => {
  try {
    await axios.post("/api/pickups", { donationId })
    toast.success("Pickup requested!")
  } catch (err) {
    console.error("Error requesting pickup:", err)
    toast.error("Failed to request pickup.")
  }
}

 const getExpiryWarning = (expiryDate: string) => {
  const distance = formatDistanceToNow(parseISO(expiryDate), { addSuffix: true })
  if (distance.includes("minute")) {
    return "Expires soon!" // Warning message when close to expiry
  }
  return distance
}
const getTimeOfExpiration = (expiryDate: string) => {
  const date = parseISO(expiryDate)  // Convert the ISO string to Date object
  const formattedTime = format(date, "h:mm a")  // Format it to something like '3:00 PM'

  return formattedTime  // You can return this as needed
}

const deleteDonation = async (donationId: string) => {
    setLoading(true)
    try {
      await axios.delete(`/api/donations/${donationId}`)
      toast.success("Donation deleted successfully!")
      setDonations(donations.filter((donation) => donation.id !== donationId))
    } catch (err) {
      toast.error("Failed to delete donation.")
      console.error("Error deleting donation:", err)
    } finally {
      setLoading(false)
    }
  }
  // const hasRated = donations.ratings.some(rating => rating.userId === session?.user.id)

  const fetchDonations = async () => {
      const res = await axios.get("/api/donations")
      setDonations(res.data)
    }

  useEffect(() => {
    fetchDonations()
  }, [])

  return (
    <>
    {donations.length === 0 && (
      <p className="text-sm text-gray-600 mb-4">
        No nearby donations found. Showing all available donations.
      </p>
    )}
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {donations.map((donation) => (
        <Card key={donation.id} className="overflow-hidden border p-4 space-y-4 rounded-lg shadow">
          <Image
            src={donation.image}
            alt={donation.title}
            width={500}
            height={300}
            className="object-cover w-full h-48 rounded-lg"
          />
          <CardContent className="space-y-2 p-4">
            <h3 className="font-bold text-lg">{donation.title}</h3>
            <p className="text-sm text-gray-600">{donation.category} • {donation.itemSize}</p>

            {/* Expiry Warning */}
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-gray-400" />
              <span className={`text-sm ${getExpiryWarning(donation.expiryDate).includes("soon") ? "text-red-500" : "text-gray-500"}`}>
                {getExpiryWarning(donation.expiryDate)}
              </span>
            </div>

            {/* Donor info */}
            <div className="text-sm text-gray-600 flex items-center gap-2">
              <MapPin className="w-4 h-4 text-gray-400" />
              {donation.donor.restaurantName}
            </div>

            {/* Time of Expiry */}
            <div className="text-sm text-gray-600 flex items-center gap-2">
              <Clock className="w-4 h-4 text-gray-400" />
              {getTimeOfExpiration(donation.expiryDate) || 'N/A'}
            </div>

            {/* Rating */}
            <div className="flex items-center gap-1">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className={`w-4 h-4 ${i < avgRating(donation.ratings) ? "text-yellow-500" : "text-gray-300"}`}
                  fill={i < avgRating(donation.ratings) ? "currentColor" : "none"}
                />
              ))}
              <span className="text-xs text-gray-500">({donation.ratings.length})</span>
            </div>

            {/* Request Pickup button */}
            {session?.user?.role === "RECEIVER" && (
              <Button
                className="mt-2 w-full bg-orange-500"
                variant="outline"
                onClick={() => handlePickupRequest(donation.id)}
              >
                Request Pickup
              </Button>
            )}

            {/* Delete button for donors */}
            {session?.user?.role === "DONOR" && (
              <Button
                className="mt-2 w-full bg-red-500"
                variant="outline"
                onClick={() => deleteDonation(donation.id)}
                disabled={loading}
              >
                {loading ? "Deleting..." : "Delete Donation"}
              </Button>
            )}
          </CardContent>
        </Card>
      ))}
    </div>
    {/* <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {donations.map((donation) => (
        <Card key={donation.id} className="overflow-hidden">
          <Image src={donation.image} alt={donation.title} width={500} height={300} className="object-cover w-full h-48" />
          <CardContent className="space-y-2 p-4">
            <h3 className="font-bold text-lg">{donation.title}</h3>
            <p className="text-sm text-gray-600">{donation.category} • {donation.itemSize}</p>
            <p className="text-sm text-gray-600">Donor: {donation.donor.restaurantName}</p>
            <div className="text-xs text-gray-500 flex items-center gap-1">
              <MapPin className="w-4 h-4 text-gray-400" />
              {donation.pickupLat.toFixed(4)}, {donation.pickupLng.toFixed(4)}
            </div>

            <div className="flex items-center gap-1">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className={`w-4 h-4 ${i < avgRating(donation.ratings) ? "text-yellow-500" : "text-gray-300"}`}
                  fill={i < avgRating(donation.ratings) ? "currentColor" : "none"}
                />
              ))}
              <span className="text-xs text-gray-500">({donation.ratings.length})</span>
            </div>
            {session?.user && (
              <InlineRating
                donationId={donation.id}
                userId={session.user.id}
                onRated={() => fetchDonations()}
              /> 
            )}
            {session?.user?.role === "RECEIVER" && (
              <Button className="mt-2 w-full bg-orange-500" variant="outline" onClick={()=> handlePickupRequest(donation.id)}>Request Pickup</Button>
            )}
          </CardContent>
        </Card>
      ))}
    </div> */}
  </>  
  )
}

function avgRating(ratings: { value: number }[]) {
  if (!ratings.length) return 0
  const total = ratings.reduce((sum, r) => sum + r.value, 0)
  return Math.round(total / ratings.length)
}
