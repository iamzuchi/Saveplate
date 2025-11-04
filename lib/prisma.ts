import { PrismaClient } from "@prisma/client"

const globalForPrisma = global as unknown as { prisma: PrismaClient }

const prismaClientOptions = {
  log: process.env.NODE_ENV === "development" ? ["error", "warn"] : ["error"],
  errorFormat: "pretty",
} as const

export const prisma =
  globalForPrisma.prisma ||
  new PrismaClient(prismaClientOptions).$extends({
    query: {
      $allOperations({ operation, model, args, query }) {
        return query(args).catch((error: any) => {
          // Enhanced error logging for database connection issues
          if (
            error.code === "P1001" ||
            error.code === "P1017" ||
            error.message?.includes("Can't reach database server") ||
            error.message?.includes("server closed the connection")
          ) {
            console.error("\n❌ Database connection error:")
            console.error("- Check if DATABASE_URL is correctly set in your .env file")
            console.error("- Verify the database server is running and accessible")
            console.error("- Check your network connection and firewall settings")
            console.error("- If using Neon, ensure the connection string uses the correct pooler URL")
            console.error(`- DATABASE_URL: ${process.env.DATABASE_URL ? "✅ Set" : "❌ NOT SET"}`)
            if (process.env.DATABASE_URL) {
              const url = new URL(process.env.DATABASE_URL)
              console.error(`- Database host: ${url.hostname}`)
              console.error(`- Database port: ${url.port || "5432"}`)
            }
          }
          throw error
        })
      },
    },
  })

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma
}

// Test connection on startup (only in development)
if (process.env.NODE_ENV === "development") {
  prisma
    .$connect()
    .then(() => {
      console.log("✅ Database connection successful")
    })
    .catch((error: any) => {
      console.error("❌ Database connection failed on startup")
      console.error("Error:", error.message)
      if (!process.env.DATABASE_URL) {
        console.error("\n⚠️  DATABASE_URL environment variable is not set!")
        console.error("Please create a .env.local file with your DATABASE_URL")
        console.error("Example format:")
        console.error('DATABASE_URL="postgresql://user:password@host:5432/database?sslmode=require"')
      }
    })
}

export default prisma
