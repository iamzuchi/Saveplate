"use client"

import { Bell, Menu, Search, Mail } from "lucide-react"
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
    <div className="flex items-center justify-between px-6 py-4 border-b bg-[#FFFAF5] shadow-sm">
      <div className="flex items-center space-x-3">
        <Button variant="ghost" size="icon" onClick={() => setSidebarOpenAction(true)} className="md:hidden">
          <Menu className="h-5 w-5" />
        </Button>
        {/* <p className="text-sm text-gray-700">
          Welcome, <span className="font-semibold">{session?.user?.name || "User"}</span> 👋
        </p>*/}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-600" />
          <Input
            type="text"
            placeholder="Search donation"
            className="border-none rounded pl-10 pr-2 py-1 text-sm outline-none bg-white"
          />
        </div>
      </div>

      <div className="flex items-center gap-4">
        {/* Envelope with badge */}
        <div className="relative cursor-pointer">
          <Mail className="h-5 w-5 text-gray-600" />
          <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
            2
          </span>
        </div>

        {/* Bell with badge */}
        <div className="relative cursor-pointer">
          <Bell className="h-5 w-5 text-gray-600" />
          <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
            8
          </span>
        </div>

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
