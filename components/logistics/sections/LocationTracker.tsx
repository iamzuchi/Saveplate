"use client"

import { useEffect, useState } from "react"

export default function LocationTracker() {
  const [location, setLocation] = useState<{ lat: number; lng: number } | null>(null)

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const lat = position.coords.latitude
          const lng = position.coords.longitude
          setLocation({ lat, lng })
          console.log("User location:", { lat, lng })
        },
        (error) => {
          console.error("Error getting location:", error)
        }
      )
    } else {
      console.error("Geolocation is not supported by this browser.")
    }
  }, [])

  return (
    <div>
      {location ? (
        <p>Location: {location.lat}, {location.lng}</p>
      ) : (
        <p>Getting location…</p>
      )}
    </div>
  )
}
