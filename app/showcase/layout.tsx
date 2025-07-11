// app/showcase/layout.tsx
"use client"

import { AuthProvider } from "@/components/auth-provider"

export default function ShowcaseLayout({ children }: { children: React.ReactNode }) {
  return <AuthProvider>{children}</AuthProvider>
}
