import { prisma } from "@/lib/prisma"
import { hash } from "bcrypt"

export async function POST(req: Request) {
  const { token, password } = await req.json()

  const record = await prisma.passwordResetToken.findUnique({ where: { token } })
  if (!record || record.expires < new Date())
    return new Response("Token invalid or expired", { status: 400 })

  const hashedPassword = await hash(password, 10)

  await prisma.user.update({
    where: { email: record.identifier },
    data: { password: hashedPassword },
  })

  await prisma.passwordResetToken.delete({ where: { token } })

  return new Response("Password reset successfully", { status: 200 })
}
