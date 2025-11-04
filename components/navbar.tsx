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
import { usePathname } from "next/navigation"

const navigationItems = [
  { name: "Home", href: "#" },
  { name: "About", href: "#about" },
  { name: "Our Services", href: "#services" },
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
  const [activeHash, setActiveHash] = React.useState("")
  const pathname = usePathname()

  React.useEffect(() => {
    // Get initial hash
    setActiveHash(window.location.hash)

    // Update hash on navigation
    const handleHashChange = () => {
      setActiveHash(window.location.hash)
    }

    // Detect active section on scroll
    const handleScroll = () => {
      const sections = navigationItems
        .filter((item) => item.href.startsWith("#") && item.href !== "#")
        .map((item) => ({
          id: item.href.substring(1),
          href: item.href,
        }))

      let current = ""
      const scrollPosition = window.scrollY + 200

      sections.forEach((section) => {
        const element = document.getElementById(section.id)
        if (element) {
          const offsetTop = element.offsetTop
          if (scrollPosition >= offsetTop) {
            current = section.href
          }
        }
      })

      // If scrolled to top, set home as active
      if (scrollPosition < 300 && pathname === "/") {
        current = "#"
      }

      if (current) {
        setActiveHash(current)
      }
    }

    window.addEventListener("hashchange", handleHashChange)
    window.addEventListener("scroll", handleScroll, { passive: true })
    
    // Initial check
    handleScroll()

    return () => {
      window.removeEventListener("hashchange", handleHashChange)
      window.removeEventListener("scroll", handleScroll)
    }
  }, [pathname])

  const isActive = (href: string) => {
    if (href === "#") {
      return pathname === "/" && activeHash === ""
    }
    return activeHash === href || (href.startsWith("#") && activeHash === href)
  }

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
            {navigationItems.map((item) => {
              const active = isActive(item.href)
              return (
                <a
                  key={item.name}
                  href={item.href}
                  className={`text-sm font-medium px-2 py-1 transition-colors relative ${
                    active
                      ? "text-black after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-black"
                      : "text-gray-600 hover:text-black"
                  }`}
                >
                  {item.name}
                </a>
              )
            })}
          </div>

          {/* Desktop Login Dropdown */}
          <div className="hidden md:flex md:items-center md:space-x-4">
            <Button className="bg-50 border-none hover:bg-orange-50 text-black" onClick={() => signIn("credentials", { callbackUrl: "/dashboard" })}>
              Log in</Button>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" className="gap-2 bg-white border-gray-300 text-gray-700 hover:text-black hover:border-gray-400">
                  Join Us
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
                    {navigationItems.map((item) => {
                      const active = isActive(item.href)
                      return (
                        <a
                          key={item.name}
                          href={item.href}
                          className={`text-lg font-medium transition-colors relative ${
                            active
                              ? "text-foreground after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-black"
                              : "text-muted-foreground hover:text-foreground"
                          }`}
                          onClick={() => setIsOpen(false)}
                        >
                          {item.name}
                        </a>
                      )
                    })}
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
