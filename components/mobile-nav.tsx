"use client"

import { Menu } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Sheet, SheetClose, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import Link from "next/link"
import { useAuth } from "./auth-provider"

export function MobileNav() {
  const { isAuthenticated, isRecruiter, isAthlete, logout } = useAuth()

  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" className="md:hidden">
          <Menu className="h-5 w-5" />
          <span className="sr-only">Toggle menu</span>
        </Button>
      </SheetTrigger>
      <SheetContent side="right">
        <div className="flex flex-col gap-4 mt-8">
          <SheetClose asChild>
            <Link href="/baseball" className="text-sm font-medium transition-colors hover:text-primary">
              Search Athletes
            </Link>
          </SheetClose>
          <SheetClose asChild>
            <Link href="/showcase" className="text-sm font-medium transition-colors hover:text-primary">
              Showcases
            </Link>
          </SheetClose>
          <SheetClose asChild>
            <Link href="/pricing" className="text-sm font-medium transition-colors hover:text-primary">
              Pricing
            </Link>
          </SheetClose>
          <div className="flex flex-col gap-2 mt-4">
            {isAuthenticated ? (
              <>
                <SheetClose asChild>
                  <Link href={isRecruiter ? "/dashboard" : isAthlete ? "/athlete/dashboard" : "/profile"}>
                    <Button variant="secondary" className="w-full">
                      {isRecruiter ? "Dashboard" : isAthlete ? "My Dashboard" : "My Profile"}
                    </Button>
                  </Link>
                </SheetClose>
                <Button className="w-full" onClick={logout}>
                  Log out
                </Button>
              </>
            ) : (
              <>
                <SheetClose asChild>
                  <Link href="/login">
                    <Button variant="secondary" className="w-full">
                      Log in
                    </Button>
                  </Link>
                </SheetClose>
                <SheetClose asChild>
                  <Link href="/signup">
                    <Button className="w-full">Sign up</Button>
                  </Link>
                </SheetClose>
              </>
            )}
          </div>
        </div>
      </SheetContent>
    </Sheet>
  )
}
