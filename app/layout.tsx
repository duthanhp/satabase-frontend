import type React from "react"
import { Inter, Anton } from "next/font/google"
import "./globals.css"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import { Providers } from "./providers"

// Fonts
const inter = Inter({ subsets: ["latin"], display: "swap", variable: "--font-inter" })
const anton = Anton({ weight: ["400"], subsets: ["latin"], display: "swap", variable: "--font-anton" })

export const metadata = {
  title: "Statabase - Sports Player Database",
  description: "A searchable database of sports players for recruiters and coaches.",
    generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="stylesheet" type="text/css" href="https://use.typekit.net/qjz4vlc.css" />
      </head>
      <body className={`${inter.variable} ${anton.variable} font-owners`}>
        <Providers>
          <div className="flex min-h-screen flex-col">
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
        </Providers>
      </body>
    </html>
  )
}
