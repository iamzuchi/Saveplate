import NextAuth, { DefaultSession, DefaultUser } from "next-auth"
import { JWT } from "next-auth/jwt"

declare module "next-auth" {
  interface Session {
     user: {
       id: string
      role: string
      emailVerified?: string | null
      restaurantName?: string | null
      restaurantAddress?: string | null
    } & DefaultSession["user"]
  }

  interface User extends DefaultUser {
     id: string
    role: string
    emailVerified?: string | null
    restaurantName?: string | null
    restaurantAddress?: string | null
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    sub?: string
    role?: string
    phoneNumber?: string | null
    age?: number | null
    restaurantName?: string | null
    restaurantAddress?: string | null
    emailVerified?: string | null
    image?: string | null
  }
}


export type Pickup = {
  id: string
  donationId: string
  donation: { title: string }
  requester: { name: string }
  requesterId: string
  driver?: { name: string }
  driverId?: string
  status: "Pending" | "Assigned" | "Picked" | "Delivered"
  pickedAt?: string | null
  deliveredAt?: string | null
  distanceKm?: number
  createdAt: string
}


type SelectedDriver = {
  name: string;
  address?: string;
}