"use client"

import { useSession } from "next-auth/react"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import { toast } from "sonner"
import axios from "axios"
import GeneratedAvatar from "@/components/GeneratedAvatar"

export default function DashboardPage() {
  const { data: session, status } = useSession()
  console.log("Session Data:", session) // Debugging log to check session data
  const router = useRouter()
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login")
    }
  }, [status, router])

  useEffect(() => {
    if (session?.user && !session.user.emailVerified) {
        toast.info("your email is not Verified")
    }
  }, [session])

  const handleResendEmail = async () => {
    setLoading(true)
    try {
      const res = await axios.post("/api/resend-verification", {
        email: session?.user?.email,
      })
      toast.success(res.data.message)
    } catch (err: any) {
      toast.error(err.response?.data?.error || "Error resending email.")
    } finally {
      setLoading(false)
    }
  }


  if (status === "loading") {
    return <div className="flex items-center justify-center h-screen">Loading...</div>
  }

  if (!session?.user) return null

  return (
    <div className="p-6 space-y-8">
      <h1 className="text-3xl font-bold">Welcome to SavePlate, {session?.user?.name}</h1>
      <GeneratedAvatar name={session?.user?.name || "SP"} size={36} />


      <div className="rounded-xl border p-4 bg-white shadow space-y-4">
        <h2 className="text-xl font-semibold">Account Info</h2>
        <p><strong>Email:</strong> {session?.user?.email}</p>
        <p><strong>Role:</strong> {session?.user?.role}</p>
        <p>
          <strong>Email Verified:</strong>{" "}
          {session?.user?.emailVerified ? "Yes ✅" : "No ❌"}
        </p>

        {!session?.user?.emailVerified && (
          <button
            onClick={handleResendEmail}
            disabled={loading}
            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
          >
            {loading ? "Sending..." : "Resend Verification Email"}
          </button>
        )}
      </div>

      <div className="rounded-xl border p-4 bg-white shadow space-y-4">
        <h2 className="text-xl font-semibold">Recent Activity</h2>
        <p>No recent activity yet.</p>
      </div>
    </div>
  )
}
