"use client"

import { GoogleMap, useJsApiLoader, Marker } from "@react-google-maps/api"
import { useEffect, useState } from "react"

interface Donation {
  id: string
  title: string
  pickupLat: number
  pickupLng: number
}

export default function MapComponent() {
  const [userPosition, setUserPosition] = useState<{ lat: number; lng: number } | null>(null)
  const [donations, setDonations] = useState<Donation[]>([])

  const { isLoaded } = useJsApiLoader({
    googleMapsApiKey: process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY!,
  })

  useEffect(() => {
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setUserPosition({
          lat: position.coords.latitude,
          lng: position.coords.longitude,
        })
      },
      (error) => {
        console.error("Location permission denied", error)
      }
    )
  }, [])

  useEffect(() => {
    const fetchDonations = async () => {
      if (userPosition) {
        const res = await fetch(
          `/api/donations?lat=${userPosition.lat}&lng=${userPosition.lng}`
        )
        const data = await res.json()
        setDonations(data)
      }
    }
    fetchDonations()
  }, [userPosition])

  if (!isLoaded) return <p>Loading map…</p>

  return (
    <div className="w-full h-[500px] rounded-lg overflow-hidden">
      {userPosition && (
        <GoogleMap
          mapContainerStyle={{ width: "100%", height: "100%" }}
          center={userPosition}
          zoom={13}
        >
          {/* User Marker */}
          <Marker position={userPosition} />

          {/* Donation Markers */}
          {donations.map((donation) => (
            <Marker
              key={donation.id}
              position={{ lat: donation.pickupLat, lng: donation.pickupLng }}
              label={donation.title}
            />
          ))}
        </GoogleMap>
      )}
    </div>
  )
}
