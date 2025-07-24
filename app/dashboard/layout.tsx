"use client"

import AuthSessionProvider from "@/components/SessionProviderWrapper"
import { Sidebar } from "@/components/Sidebar"
import { Topbar } from "@/components/Topbar"

import { useState } from "react"

import { Toaster } from "sonner"


export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <AuthSessionProvider>
    <div className="flex h-screen">
      <Sidebar open={sidebarOpen} setOpenAction={setSidebarOpen} />

      <div className="flex flex-col flex-1 bg-orange-50">
        <Toaster richColors position="top-right" />
        <Topbar setSidebarOpenAction={setSidebarOpen} />
        <main className="p-6 overflow-auto">{children}</main>

      </div>
    </div>
    </AuthSessionProvider>
  )
}
