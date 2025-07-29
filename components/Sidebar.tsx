"use client"

import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import Link from "next/link"
import Image from "next/image"
import { Store, Truck, X, ChevronDown, LayoutGrid, LogOut } from "lucide-react"
import { Dispatch, SetStateAction, useState } from "react"
import { signOut } from "next-auth/react"

interface SidebarProps {
  open: boolean
  setOpenAction: Dispatch<SetStateAction<boolean>>
}

export function Sidebar({ open, setOpenAction }: SidebarProps) {
  const [showMarketDropdown, setShowMarketDropdown] = useState(false)

  return (
    <aside
      className={`fixed top-0 left-0 h-screen w-64 text-white z-50 p-6 space-y-6 transition-transform duration-300 transform ${
        open ? "translate-x-0" : "-translate-x-full"
      } md:relative md:translate-x-0 flex flex-col`}
      style={{
        backgroundImage: "url('/sapside.png')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="flex justify-between items-center">
        <Image
          src="/Saplogo.svg"
          alt="Save A Plate Logo"
          width={48}
          height={48}
          className="inline-block mr-2 bg-white"
        />
        <h2 className="text-xl font-bold">SAP</h2>
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setOpenAction(false)}
          className="md:hidden text-white"
        >
          <X className="h-6 w-6" />
        </Button>
      </div>

      <Separator className="bg-orange-400" />

      {/* Sidebar links */}
      <div className="flex flex-col flex-grow space-y-4">
        <Link href="/dashboard">
          <Button
            variant="ghost"
            className="justify-start text-white w-full hover:bg-white hover:text-black hover:border hover:border-white"
          >
            <LayoutGrid className="mr-2 h-5 w-5" /> Dashboard
          </Button>
        </Link>

        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <Link href="/dashboard/donations" className="w-full">
              <Button
                variant="ghost"
                className="flex items-center justify-start w-full text-white hover:bg-white hover:text-black hover:border hover:border-white"
              >
                <Store className="mr-2 h-5 w-5" />
                Marketplace
              </Button>
            </Link>

            <Button
              variant="ghost"
              size="icon"
              onClick={() => setShowMarketDropdown(!showMarketDropdown)}
              className="text-white hover:bg-white hover:text-black hover:border hover:border-white"
            >
              <ChevronDown
                className={`h-5 w-5 transition-transform ${
                  showMarketDropdown ? "rotate-180" : ""
                }`}
              />
            </Button>
          </div>

          {showMarketDropdown && (
            <div className="ml-2 mt-2 rounded-lg bg-white/20 backdrop-blur-sm p-2 space-y-1 shadow-lg">
              {["Fruits", "Vegetables", "Baked Goods", "Drinks & Snacks", "Prepared Meals"].map(
                (item) => (
                  <Link
                    key={item}
                    href={`/dashboard/donations?category=${encodeURIComponent(item)}`}
                  >
                    <Button
                      variant="ghost"
                      className="justify-start w-full text-white hover:bg-white hover:text-black hover:border hover:border-white"
                    >
                      {item}
                    </Button>
                  </Link>
                )
              )}
            </div>
          )}
        </div>

        <Link href="/dashboard/drivers">
          <Button
            variant="ghost"
            className="justify-start text-white w-full hover:bg-white hover:text-black hover:border hover:border-white"
          >
            <Truck className="mr-2 h-5 w-5" /> Logistics
          </Button>
        </Link>
        <Link href="/dashboard/logistics">
          <Button
            variant="ghost"
            className="justify-start text-white w-full hover:bg-white hover:text-black hover:border hover:border-white"
          >
            <Truck className="mr-2 h-5 w-5" /> Logistics
          </Button>
        </Link>
      </div>

      {/* Logout at the bottom */}
      <Button
        variant="ghost"
        onClick={() => signOut({ callbackUrl: "/" })}
        className="justify-start text-white w-full hover:bg-white hover:text-black hover:border hover:border-white"
      >
        <LogOut className="mr-2 h-5 w-5" /> Logout
      </Button>
    </aside>
  )
}
