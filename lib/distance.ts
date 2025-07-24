import axios from "axios"

export async function getDistanceInKm(origin: string, destination: string): Promise<number> {
    const encodedOrigin = encodeURIComponent(origin)
    const encodedDest = encodeURIComponent(destination)

    const url = `https://maps.googleapis.com/maps/api/distancematrix/json?origins=${encodedOrigin}&destinations=${encodedDest}&key=${process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY}`

    const res = await axios.get(url)
    const meters = res.data.rows[0]?.elements[0]?.distance?.value

    return meters ? meters / 1000 : 0
}