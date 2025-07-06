import { prisma } from "@/lib/prisma"
import { sendVerificationEmail } from "@/lib/mailer"
import { randomBytes } from "crypto"
import { NextResponse } from "next/server"

export async function POST(req: Request) {
  const { email } = await req.json()

  // Check if user exists
  const user = await prisma.user.findUnique({
    where: { email },
  })

  if (!user) {
    return NextResponse.json({ error: "User not found." }, { status: 404 })
  }

  if (user.emailVerified) {
    return NextResponse.json({ message: "Email already verified." }, { status: 200 })
  }

  // Create a new token
  const token = randomBytes(32).toString("hex")

  await prisma.verificationToken.create({
    data: {
      identifier: email,
      token,
      expires: new Date(Date.now() + 60 * 60 * 1000),
    },
  })

  await sendVerificationEmail(email, token)

  return NextResponse.json({ message: "Verification email resent." }, { status: 200 })
}
