"use client";

import { useState } from "react";
import { Sidebar } from "@/components/Sidebar";
import { Topbar } from "@/components/Topbar";
import { Toaster } from "sonner";
import { useSession } from "next-auth/react";
import React from "react";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const { data: session, status } = useSession();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string>("");

  if (status === "loading") {
    return <div className="flex items-center justify-center h-screen">Loading...</div>;
  }

  // Redirect to login page if there's no session or the user is unauthenticated
  if (status === "unauthenticated") {
    return <div className="flex items-center justify-center h-screen">Redirecting...</div>;
  }

  return (
    <div className="flex h-screen">
      <Sidebar open={sidebarOpen} setOpenAction={setSidebarOpen} setCategoryAction={setSelectedCategory} />
      <div className="flex flex-col flex-1 bg-orange-50">
        <Toaster richColors position="top-right" />
        <Topbar setSidebarOpenAction={setSidebarOpen} />
        <main className="p-6 overflow-auto">
          {/* Pass selectedCategory to the children components */}
          {children}
        </main>
      </div>
    </div>
  );
}
