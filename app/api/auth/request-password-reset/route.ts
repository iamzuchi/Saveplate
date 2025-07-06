import { prisma } from "@/lib/prisma"
import { randomBytes } from "crypto"
import { sendResetEmail } from "@/lib/mailer"

export async function POST(req: Request) {
  const { email } = await req.json()

  const user = await prisma.user.findUnique({ where: { email } })
  if (!user) return new Response("User not found", { status: 404 })

  const token = randomBytes(32).toString("hex")

  await prisma.passwordResetToken.create({
    data: {
      identifier: email,
      token,
      expires: new Date(Date.now() + 60 * 60 * 1000),
    },
  })

  await sendResetEmail(email, token)

  return new Response("Password reset email sent", { status: 200 })
}
