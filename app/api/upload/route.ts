import { NextRequest, NextResponse } from "next/server"
import cloudinary from "@/lib/cloudinary"

export const POST = async (req: NextRequest) => {
  const formData = await req.formData()
  const file = formData.get("file") as File

  if (!file) {
    return NextResponse.json({ error: "No file provided" }, { status: 400 })
  }

  // Read file buffer
  const arrayBuffer = await file.arrayBuffer()
  const buffer = Buffer.from(arrayBuffer)

  // Upload to Cloudinary
  const uploadResponse = await new Promise((resolve, reject) => {
    cloudinary.uploader.upload_stream(
      { folder: "donations" },
      (error, result) => {
        if (error) reject(error)
        resolve(result)
      }
    ).end(buffer)
  })

  return NextResponse.json(uploadResponse)
}
