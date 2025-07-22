import Link from "next/link"
import Image from "next/image"
import { Facebook, Twitter } from "lucide-react"

export default function Footer() {
  return (
    <footer className="border-t border-border bg-black">
      <div className="container py-8 md:py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2">
              <Image
                src="https://statabase.b-cdn.net/logo%20wordmark%20white.svg"
                alt="Statabase"
                width={120}
                height={32}
                className="h-8 w-auto"
              />
            </Link>
            <p className="text-sm text-muted-foreground">
              Connecting athletes with opportunities through verified stats and profiles.
            </p>
            {/* Social Media Icons */}
            <div className="flex items-center gap-4">
              <Link
                href="https://x.com/statabasesports"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-white transition-colors"
                aria-label="Follow us on X (Twitter)"
              >
                <Twitter className="h-5 w-5" />
              </Link>
              <Link
                href="https://facebook.com/61574477272473"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-white transition-colors"
                aria-label="Follow us on Facebook"
              >
                <Facebook className="h-5 w-5" />
              </Link>
            </div>
          </div>
          <div>
            <h3 className="text-sm font-medium mb-4">Sports</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/baseball" className="text-sm text-muted-foreground hover:text-foreground">
                  Baseball
                </Link>
              </li>
              <li className="text-sm text-muted-foreground">More coming soon</li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-medium mb-4">Showcases</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/showcase" className="text-sm text-muted-foreground hover:text-foreground">
                  Upcoming Showcases
                </Link>
              </li>
              <li>
                <Link href="/pricing" className="text-sm text-muted-foreground hover:text-foreground">
                  Buy My Ticket
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-medium mb-4">For Recruiters</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/signup" className="text-sm text-muted-foreground hover:text-foreground">
                  Sign Up
                </Link>
              </li>
              <li>
                <Link href="https://statabase.promotekit.com/" className="text-sm text-muted-foreground hover:text-foreground">
                  Refer an Athlete
                </Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-8 border-t border-border/30 pt-8 text-center text-sm text-muted-foreground">
          &copy; {new Date().getFullYear()} Statabase. All rights reserved.
        </div>
      </div>
    </footer>
  )
}
