
export function calculateDistance(requesterLocation: string, driverLocation: string): number {
  // You can replace this with a more sophisticated method using geolocation libraries or APIs
  const requesterCoords = requesterLocation.split(",").map(Number)
  const driverCoords = driverLocation.split(",").map(Number)

  const lat1 = requesterCoords[0]
  const lon1 = requesterCoords[1]
  const lat2 = driverCoords[0]
  const lon2 = driverCoords[1]

  // Example using Haversine formula to calculate distance (in km)
  const R = 6371 // Radius of the Earth in km
  const dLat = (lat2 - lat1) * Math.PI / 180
  const dLon = (lon2 - lon1) * Math.PI / 180
  const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
            Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
            Math.sin(dLon / 2) * Math.sin(dLon / 2)
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
  const distance = R * c // Distance in km

  return distance
}

export function calculatePrice(distanceKm: number): number {
  // Example pricing based on distance
  const basePrice = 50 // Base price
  const pricePerKm = 10 // Price per kilometer

  return basePrice + pricePerKm * distanceKm
}
