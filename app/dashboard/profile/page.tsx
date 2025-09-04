// app/dashboard/profile/page.tsx
"use client"

import { useSession } from "next-auth/react"
import { Button } from "@/components/ui/button"
import GeneratedAvatar from "@/components/GeneratedAvatar"
import { toast } from "sonner"
import axios from "axios"
import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"

export default function ProfilePage() {
  const { data: session } = useSession()
  const [loading, setLoading] = useState(false)

  if (!session?.user) {
    return <div className="p-6">Please log in to view your profile.</div>
  }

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

  return (
    <div className="p-6 space-y-8">
      <h1 className="text-3xl font-bold">My Profile</h1>
      <GeneratedAvatar name={session?.user?.name || "SP"} size={48} />

      <div className="rounded-xl border p-4 bg-white shadow space-y-4">
        <h2 className="text-xl font-semibold">Account Info</h2>
        <p><strong>Name:</strong> {session?.user?.name}</p>
        <p><strong>Email:</strong> {session?.user?.email}</p>
        <p><strong>Role:</strong> {session?.user?.role}</p>
        <p>
          <strong>Email Verified:</strong> 
          {session?.user?.emailVerified ? "Yes ✅" : "No ❌"}
        </p>

        {!session?.user?.emailVerified && (
          <Button
            onClick={handleResendEmail}
            disabled={loading}
            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
          >
            {loading ? "Sending..." : "Resend Verification Email"}
          </Button>
        )}
        {/* Edit Profile Modal */}
        <Dialog>
          <DialogTrigger asChild>
            <Button className="bg-blue-600 text-white hover:bg-blue-700">
              Edit Profile
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Edit Profile</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              {/* <div>
                <label className="block text-sm font-medium">Name</label>
                <Input value={name} onChange={(e) => setName(e.target.value)} />
              </div>
              <Button onClick={handleSave}>Save Changes</Button> */}
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  )
}
