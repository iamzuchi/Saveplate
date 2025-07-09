import { PrismaAdapter } from "@next-auth/prisma-adapter"
import { prisma } from "@/lib/prisma"
import { NextAuthOptions, User } from "next-auth"
import GoogleProvider from "next-auth/providers/google"
import CredentialsProvider from "next-auth/providers/credentials"
import { compare } from "bcrypt"
import { JWT } from "next-auth/jwt"
import { User as NextAuthUser, Session } from "next-auth"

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
      if (!credentials?.email || !credentials?.password) return null;

      const user = await prisma.user.findUnique({
        where: { email: credentials.email },
      });

      if (!user || !user.password) return null;

      const isValid = await compare(credentials.password, user.password);
      if (!isValid) return null;

      // Return a safe object matching NextAuth User type
      return {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        emailVerified: user.emailVerified ? user.emailVerified.toISOString() : null,
        restaurantName: user.restaurantName,
        restaurantAddress: user.restaurantAddress, 
      };
    }
    }),
  ],
  session: {
    strategy: "jwt",
  },
  callbacks: {
    async jwt({ token, user, account }:{ token: JWT; user?: any; account?: any}) {
      if (user) {
        token.sub = user.id;
        token.role = user.role;
        token.emailVerified = user.emailVerified;
        token.restaurantName = user.restaurantName;
        token.restaurantAddress = user.restaurantAddress;
      }

      if (account && user) {
        token.provider = account.provider;
      }

      if (!token.emailVerified) {
        const dbUser = await prisma.user.findUnique({
          where: { email: token.email as string },
        });
        if (dbUser) {
          token.role = dbUser.role;
          token.phoneNumber = dbUser.phoneNumber;
          token.age = dbUser.age;
          token.restaurantName = dbUser.restaurantName;
          token.restaurantAddress = dbUser.restaurantAddress;
          token.emailVerified = dbUser.emailVerified?.toISOString() || null;
          token.image = dbUser.image;
        }
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
    session.user.id = token.sub;
    session.user.name = token.name;
    session.user.email = token.email;
    session.user.role = token.role;
    session.user.restaurantName = token.restaurantName;
    session.user.restaurantAddress = token.restaurantAddress;
    session.user.emailVerified = token.emailVerified ?? null;
    session.user.image = token.image;
  }
      return session;
    },
  },
  secret: process.env.NEXTAUTH_SECRET,
  pages: {
    signIn: "/login",
  },
};
