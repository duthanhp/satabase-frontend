"use client"

import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { MobileNav } from "./mobile-nav"
import { useAuth } from "./auth-provider"

export default function Navbar() {
  const { isAuthenticated, isRecruiter, isAthlete, user, logout } = useAuth()

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-card">
      <div className="container flex h-16 items-center justify-between">
        <div className="flex items-center gap-2">
          <Link href="/" className="flex items-center gap-2">
            <Image
              src="https://statabase.b-cdn.net/logo%20wordmark%20white.svg"
              alt="Statabase"
              width={120}
              height={32}
              className="h-6 w-auto"
            />
          </Link>
        </div>

        <nav className="hidden md:flex items-center gap-6">
          <Link href="/baseball" className="text-sm font-medium font-owners transition-colors hover:text-[#CF152D]">
            Search Athletes
          </Link>
          <Link href="/showcase" className="text-sm font-medium font-owners transition-colors hover:text-[#CF152D]">
            Showcases
          </Link>
          <Link href="/pricing" className="text-sm font-medium font-owners transition-colors hover:text-[#CF152D]">
            Pricing
          </Link>
        </nav>

        <div className="flex items-center gap-2">
          <div className="hidden md:flex gap-2">
            {isAuthenticated ? (
              <>
                {isAthlete && (
                  <Link href="/athlete/dashboard">
                    <Button variant="secondary">My Dashboard</Button>
                  </Link>
                )}
                <Button onClick={logout}>Log out</Button>
              </>
            ) : (
              <>
                <Link href="/login">
                  <Button variant="secondary">Log in</Button>
                </Link>
                <Link href="/signup">
                  <Button>Sign up</Button>
                </Link>
              </>
            )}
          </div>
          <MobileNav />
        </div>
      </div>
    </header>
  )
}
