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
          emailVerified: user.emailVerified
            ? user.emailVerified.toISOString()
            : null,
          image: user.image,
        }
      },
    }),
  ],
  session: {
    strategy: "jwt",
  },
  callbacks: {
    // ✅ Fix for OAuthAccountNotLinked: link Google to existing user
    async signIn({ user, account }) {
      if (account?.provider === "credentials") return true

      if (user?.email) {
        const existingUser = await prisma.user.findUnique({
          where: { email: user.email },
          include: { accounts: true },
        })

        if (existingUser) {
          const alreadyLinked = existingUser.accounts.some(
            (a) =>
              a.provider === account?.provider &&
              a.providerAccountId === account?.providerAccountId
          )

          if (!alreadyLinked && account) {
            await prisma.account.create({
              data: {
                userId: existingUser.id,
                type: account.type,
                provider: account.provider,
                providerAccountId: account.providerAccountId,
                access_token: account.access_token,
                refresh_token: account.refresh_token,
                expires_at: account.expires_at,
              },
            })
          }
        }
      }

      return true
    },

    async jwt({ token, user }) {
      if (user) {
        token.sub = user.id
        token.role = user.role
        token.name = user.name
        token.email = user.email
        token.restaurantName = user.restaurantName
        token.restaurantAddress = user.restaurantAddress
        token.emailVerified = user.emailVerified instanceof Date
          ? user.emailVerified.toISOString()
          : user.emailVerified
        token.image = user.image
      }
      return token
    }, 

    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.sub!
        session.user.role = token.role as string
        session.user.name = token.name ?? null
        session.user.email = token.email ?? null
        session.user.restaurantName = token.restaurantName ?? null
        session.user.restaurantAddress = token.restaurantAddress ?? null
        session.user.emailVerified = token.emailVerified ?? null
        session.user.image = token.image ?? null
      }
      return session
    },
  },
  secret: process.env.NEXTAUTH_SECRET,
  pages: {
    signIn: "/login",
  },
}
