"use client"
import { useSearchParams, useRouter } from "next/navigation"
import { useEffect, useState, Suspense } from "react"
import { Loader } from "lucide-react"

export default function VerifyEmailPage() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const [status, setStatus] = useState("Verifying...")

  useEffect(() => {
    const token = searchParams.get("token")
    if (!token) {
      setStatus("Invalid verification link.")
      return
    }

    fetch("/api/verify-email", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ token }),
    })
      .then((res) => {
        if (!res.ok) throw new Error("Failed")
        setStatus("Email verified successfully! Redirecting...")
        setTimeout(() => {
          router.push("/dashboard")
        }, 2000)
      })
      .catch(() => {
        setStatus("Verification link is invalid or expired.")
      })
  }, [searchParams, router])

  return (
    <Suspense fallback={<div><Loader /></div>}>
      <div className="flex flex-col items-center justify-center h-screen bg-orange-400">
        <h1 className="text-xl font-bold">{status}</h1>
      </div>
    </Suspense>
  ) 
}
