import NextAuth, { DefaultSession } from "next-auth"

declare module "next-auth" {
  interface Session {
     user: {
       id: string
      role: string
      emailVerified: string | null
      restaurantName?: string | null
      restaurantAddress?: string | null
    } & DefaultSession["user"]
  }

  interface User {
     id: string
    role: string
    emailVerified: string | null
    restaurantName?: string | null
    restaurantAddress?: string | null
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    sub: string
    role: string
    phoneNumber?: string | null
    age?: number | null
    restaurantName?: string | null
    restaurantAddress?: string | null
    emailVerified?: string | null
    image?: string | null
  }
}