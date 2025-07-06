import nodemailer from "nodemailer"


const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_SERVER_HOST!,
  port: Number(process.env.EMAIL_SERVER_PORT),
  auth: {
    user: process.env.EMAIL_SERVER_USER!,
    pass: process.env.EMAIL_SERVER_PASSWORD!,
  },
  secure: false,
});

export async function sendVerificationEmail(email: string, token: string) {

  const verificationUrl = `${process.env.NEXTAUTH_URL}/verify-email?token=${token}`

  await transporter.sendMail({
    from: `"SavePlate" ${process.env.EMAIL_FROM}`,
    to: email,
    subject: "Verify your email",
    html: `<p>Please click the following link to verify your email:</p><p><a href="${verificationUrl}">${verificationUrl}</a></p>`,
  })
}



export async function sendResetEmail(email: string, token: string) {
  const resetUrl = `${process.env.NEXTAUTH_URL}/reset-password?token=${token}`

  await transporter.sendMail({
    from: `"SavePlate" ${process.env.EMAIL_FROM}`,
    to: email,
    subject: "Reset your password",
    html: `<p>Click to reset your password: <a href="${resetUrl}">${resetUrl}</a></p>`,
  })
}