// app/dashboard/layout.tsx
"use client";

import { ReactNode, useState } from "react";
import { Sidebar } from "@/components/Sidebar";
import { Topbar } from "@/components/Topbar";
import { Toaster } from "sonner";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import React from "react";

interface DashboardLayoutProps {
  children: ReactNode;
  selectedCategory: string; // Specify the selectedCategory prop here
}

export default function DashboardLayout({ children }: DashboardLayoutProps) {
  const { data: session, status } = useSession();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const router = useRouter();

  if (status === "loading") {
    return <div className="flex items-center justify-center h-screen">Loading...</div>;
  }

  if (status === "unauthenticated") {
    router.push("/login"); // Redirect to login page if the user is not authenticated
    return <div className="flex items-center justify-center h-screen">Redirecting...</div>;
  }

  return (
    <div className="flex h-screen">
      <Sidebar open={sidebarOpen} setOpenAction={setSidebarOpen} setCategoryAction={() => {}} />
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
