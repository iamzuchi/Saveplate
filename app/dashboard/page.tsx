// app/dashboard/page.tsx
"use client";

import { useSession } from "next-auth/react";
import { useState } from "react";
import GeneratedAvatar from "@/components/GeneratedAvatar";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import axios from "axios";

export default function DashboardPage() {
  const { data: session } = useSession();

  if (session?.user) {
  console.log(session.user.id)
  console.log(session.user.role)
  console.log(session.user.restaurantName)
}

  const [loading, setLoading] = useState(false);

  const handleResendEmail = async () => {
    setLoading(true);
    try {
      const res = await axios.post("/api/resend-verification", {
        email: session?.user?.email,
      });
      toast.success(res.data.message);
    } catch (err: any) {
      toast.error(err.response?.data?.error || "Error resending email.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6 space-y-8">
      <h1 className="text-3xl font-bold">Welcome to SavePlate, {session?.user?.name}</h1>
      <GeneratedAvatar name={session?.user?.name || "SP"} size={36} />

      <div className="rounded-xl border p-4 bg-white shadow space-y-4">
        <h2 className="text-xl font-semibold">Account Info</h2>
        <p><strong>Email:</strong> {session?.user?.email}</p>
        <p><strong>Role:</strong> {session?.user?.role}</p>
        <p>
          <strong>Email Verified:</strong> 
          {session?.user?.emailVerified ? "Yes ✅" : "No ❌"}
        </p>

        {!session?.user?.emailVerified && (
          <Button onClick={handleResendEmail} disabled={loading} className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">
            {loading ? "Sending..." : "Resend Verification Email"}
          </Button>
        )}
      </div>
    </div>
  );
}
