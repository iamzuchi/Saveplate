import { PrismaAdapter } from "@next-auth/prisma-adapter"
import { prisma } from "@/lib/prisma"
import { NextAuthOptions } from "next-auth"
import GoogleProvider from "next-auth/providers/google"
import CredentialsProvider from "next-auth/providers/credentials"
import { compare } from "bcrypt"

export const authOptions: NextAuthOptions = {
  adapter: PrismaAdapter(prisma),
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    }),
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "text" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) return null

        const user = await prisma.user.findUnique({
          where: { email: credentials.email },
        })

        if (!user || !user.password) return null

        const isValid = await compare(credentials.password, user.password)
        if (!isValid) return null

        return {
          id: user.id,
          name: user.name,
          email: user.email,
          role: user.role,
          restaurantName: user.restaurantName,
          restaurantAddress: user.restaurantAddress,
          emailVerified: user.emailVerified ? user.emailVerified.toISOString() : null,
          image: user.image,
        }
      },
    }),
  ],
  session: {
    strategy: "jwt", // stateless sessions
  },
  callbacks: {
    async jwt({ token, user }) {
      // On login, attach user details to token
      if (user) {
        token.sub = user.id
        token.role = user.role
        token.name = user.name
        token.email = user.email
        token.restaurantName = user.restaurantName
        token.restaurantAddress = user.restaurantAddress
        token.emailVerified = user.emailVerified
      ? new Date(user.emailVerified).toISOString()
      : null
        token.image = user.image
      }
      return token
    },
    async session({ session, token }) {
      // Attach token details into session
      if (session.user) {
        session.user.id = token.sub as string
        session.user.role = token.role as string
        session.user.name = token.name as string
        session.user.email = token.email as string
        session.user.restaurantName = token.restaurantName as string | null
        session.user.restaurantAddress = token.restaurantAddress as string | null
        session.user.emailVerified = token.emailVerified as string | null
        session.user.image = token.image as string | null
      }
      return session
    },
  },
  secret: process.env.NEXTAUTH_SECRET,
  pages: {
    signIn: "/login",
  },
}
