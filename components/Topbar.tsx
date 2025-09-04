"use client"

import { Bell, Menu, Search } from "lucide-react"
import { Button } from "@/components/ui/button"
import Image from "next/image"
import { useSession } from "next-auth/react"
import { useRouter } from "next/navigation"
import GeneratedAvatar from "./GeneratedAvatar"
import { Input } from "./ui/input"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "./ui/tooltip"

export function Topbar({ setSidebarOpenAction }: { setSidebarOpenAction: (open: boolean) => void }) {
  const { data: session } = useSession()
  const router = useRouter()

  return (
    <div className="flex items-center justify-between px-6 py-4 border-b bg-white shadow-sm">
      <div className="flex items-center space-x-3">
        <Button variant="ghost" size="icon" onClick={() => setSidebarOpenAction(true)} className="md:hidden">
          <Menu className="h-5 w-5" />
        </Button>
        <Search className="h-5 w-5 text-gray-600" />
        <Input
          type="text"
          placeholder="Search..."
          className="border rounded px-2 py-1 text-sm outline-none"
        />
      </div>

      <div className="flex items-center gap-4">
        <Bell className="h-5 w-5 text-gray-600 cursor-pointer" />

        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>
              {session?.user?.image ? (
                <Image
                  src={session.user.image}
                  alt="Profile"
                  width={40}
                  height={40}
                  className="rounded-full cursor-pointer"
                  onClick={() => router.push("/dashboard/profile")}
                />
              ) : (
                <div
                  onClick={() => router.push("/dashboard/profile")}
                  className="cursor-pointer"
                >
                  <GeneratedAvatar name={session?.user?.name || "SP"} />
                </div>
              )}
            </TooltipTrigger>
            <TooltipContent side="bottom">
              {session?.user?.name || "User"}
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
      </div>
    </div>
  )
}
