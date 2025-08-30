"use client"

import * as React from "react"
import { ChevronDownIcon, MenuIcon } from "lucide-react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import Link from "next/link"
import { signIn } from "next-auth/react"

const navigationItems = [
  { name: "Home", href: "#" },
  { name: "About", href: "#about" },
  { name: "Services", href: "#services" },
  { name: "Contact", href: "#contact" },
]

const loginOptions = [
  {
    name: "Register as Donor",
    href: "/signup",
    description: "Share, Support, Save, Impact",
  },
  {
    name: "Register as Rider",
    href: "/signup",
    description: "Deliver, Drive, Connect, Server.",
  },
  {
    name: "Register as Receiver",
    href: "/signup",
    description: "Access, Nourish. Dignity, Hope",
  },
]

export function Navbar() {
  const [isOpen, setIsOpen] = React.useState(false)

  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-orange-50/95 shadow-sm">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <div className="flex items-center">
            <Link href="/" className="flex items-center space-x-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                <Image src="/Saplogo.svg" alt="Logo" width={40} height={40} className="bg-white" />
              </div>
              <span className="text-xl font-bold">SAP</span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex md:items-center md:space-x-12">
            {navigationItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="text-sm font-medium text-gray-600 px-2 py-1 transition-colors hover:text-black"
              >
                {item.name}
              </a>
            ))}
          </div>

          {/* Desktop Login Dropdown */}
          <div className="hidden md:flex md:items-center md:space-x-4">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" className="gap-2 bg-white border-gray-300 text-gray-700 hover:text-black hover:border-gray-400">
                  Get Started
                  <ChevronDownIcon className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-64">
                {loginOptions.map((option, index) => (
                  <React.Fragment key={option.name}>
                    <DropdownMenuItem asChild>
                      <a href={option.href} className="flex flex-col items-start space-y-1 p-3 text-gray-700 hover:text-black">
                        <div className="font-medium text-orange-400">{option.name}</div>
                        <div className="text-xs text-muted-foreground">{option.description}</div>
                      </a>
                    </DropdownMenuItem>
                    {index < loginOptions.length - 1 && <DropdownMenuSeparator />}
                  </React.Fragment>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
            <Button className="bg-orange-500 hover:bg-orange-600 text-white" onClick={() => signIn("credentials", { callbackUrl: "/dashboard" })}>
              Login</Button>
          </div>

          {/* Mobile Menu */}
          <div className="md:hidden">
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon">
                  <MenuIcon className="h-6 w-6" />
                  <span className="sr-only">Open menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-80">
                <SheetHeader>
                  <SheetTitle className="text-left  text-xl font-semibold text-orange-500">Menu</SheetTitle>
                </SheetHeader>
                <div className="mt-6 flex flex-col space-y-6">
                  {/* Mobile Navigation Links */}
                  <div className="flex flex-col space-y-4">
                    {navigationItems.map((item) => (
                      <a
                        key={item.name}
                        href={item.href}
                        className="text-lg font-medium text-muted-foreground transition-colors hover:text-foreground"
                        onClick={() => setIsOpen(false)}
                      >
                        {item.name}
                      </a>
                    ))}
                  </div>

                  {/* Mobile Login Options */}
                  <div className="border-t pt-6">
                    <h3 className="mb-4 text-sm font-semibold text-muted-foreground">LOGIN OPTIONS</h3>
                    <div className="flex flex-col space-y-3">
                      {loginOptions.map((option) => (
                        <a
                          key={option.name}
                          href={option.href}
                          className="flex flex-col space-y-1 rounded-lg border border-gray-200 p-3 transition-colors hover:bg-orange-50"
                          onClick={() => setIsOpen(false)}
                        >
                          <div className="font-medium">{option.name}</div>
                          <div className="text-xs text-muted-foreground">{option.description}</div>
                        </a>
                      ))}
                    </div>
                  </div>

                  {/* Mobile CTA */}
                  <div className="border-t pt-6">
                    <Button className="w-full bg-orange-500 hover:bg-orange-600 text-white" onClick={() => signIn("credentials", { callbackUrl: "/dashboard" })}>
                       Login
                    </Button>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </nav>
  )
}
