"use client"

import { GoogleMap, useJsApiLoader, Marker } from "@react-google-maps/api"
import { useEffect, useState } from "react"

type PickupMarker = {
  id: string
  lat: number
  lng: number
  title: string
  status?: string
}

type Props = {
  center: { lat: number; lng: number }
  pickups: PickupMarker[]
  onPickupClick?: (id: string) => void
  mapHeight?: string
}

export default function MapView({ center, pickups, onPickupClick }: Props) {
  const { isLoaded } = useJsApiLoader({
    googleMapsApiKey: process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY!,
  })

  if (!isLoaded) return <div>Loading Map…</div>



  return (
    <GoogleMap
      mapContainerClassName="w-full h-[600px] rounded-lg overflow-hidden"
      center={center}
      zoom={12}
    >
      {pickups.map((pickup) => (
        <Marker
          key={pickup.id}
          position={{ lat: pickup.lat, lng: pickup.lng }}
          onClick={() => onPickupClick && onPickupClick(pickup.id)}
          icon={{
            url:
              pickup.status === "Assigned"
                ? "/icons/marker-green.png"
                : "/icons/marker-orange.png",
            scaledSize: new window.google.maps.Size(32, 32),
          }}
          label={{
            text: pickup.title,
            className: "text-[12px] font-semibold bg-white px-1 py-0.5 rounded",
          }}
        />
      ))}
    </GoogleMap>
  )
}
