"use client"

import type React from "react"
import { createContext, useContext, useEffect, useState, useCallback, useRef } from "react"
import { useRouter } from "next/navigation"

type User = {
  id: number | string
  username?: string
  email: string
  firstName?: string
  lastName?: string
  role?: string
  isApproved?: boolean
  recruiterProfile?: any
  athleteProfile?: any
  baseballDetails?: {
    documentId: string
    firstName?: string
    lastName?: string
    [key: string]: any
  }
  membership?: {
    id: number
    documentId: string
    tierName: string
    ticketCredits: number
    price: number
    stripePriceId: string
  }
  [key: string]: any
}

type AuthContextType = {
  user: User | null
  isLoading: boolean
  isAuthenticated: boolean
  isRecruiter: boolean
  isAthlete: boolean
  isApprovedRecruiter: boolean
  login: (token: string, userData: any) => void
  logout: () => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [isHydrated, setIsHydrated] = useState(false)
  const router = useRouter()
  const tokenVerificationRef = useRef<boolean>(false)

  const logout = useCallback(() => {
    console.log("Logging out user...")

    // Check if localStorage is available
    if (typeof window !== "undefined" && typeof localStorage !== "undefined") {
      localStorage.removeItem("token")
      localStorage.removeItem("user")
    }

    setUser(null)
    tokenVerificationRef.current = false
    router.push("/login")
  }, [router])

  const verifyToken = useCallback(
    async (token: string) => {
      // Prevent multiple simultaneous token verifications
      if (tokenVerificationRef.current) return
      tokenVerificationRef.current = true

      try {
        console.log("Verifying token...")
        const response = await fetch(
          `${process.env.NEXT_PUBLIC_STRAPI_URL || "http://localhost:1337"}/api/users/me?populate[baseballDetails]=*&populate[membership]=*&populate[recruiterDetails]=*`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          },
        )

        if (!response.ok) {
          console.error("Token verification failed:", response.status)
          logout()
          return
        }

        const userData = await response.json()
        console.log("Token verification successful, user data:", {
          email: userData.email,
          hasBaseballDetails: !!userData.baseballDetails,
          hasRecruiterDetails: !!userData.recruiterDetails,
        })

        // Set role and approval status based on relations
        if (userData.baseballDetails) {
          userData.role = "athlete"
          userData.athleteProfile = userData.baseballDetails
        } else if (userData.recruiterDetails) {
          userData.role = "recruiter"
          userData.recruiterProfile = userData.recruiterDetails
          userData.isApproved = userData.recruiterDetails.approved || false
        } else {
          userData.role = "user"
        }

        // Update stored user data
        if (typeof window !== "undefined" && typeof localStorage !== "undefined") {
          localStorage.setItem("user", JSON.stringify(userData))
        }
        setUser(userData)
      } catch (error) {
        console.error("Token verification error:", error)
        logout()
      } finally {
        setIsLoading(false)
        tokenVerificationRef.current = false
      }
    },
    [logout],
  )

  const login = useCallback((token: string, userData: any) => {
    console.log("Auth provider login called:", {
      hasToken: !!token,
      hasUserData: !!userData,
      userEmail: userData?.email,
    })

    // Check if localStorage is available
    if (typeof window === "undefined" || typeof localStorage === "undefined") {
      console.error("localStorage is not available")
      throw new Error("Local storage is not available")
    }

    try {
      localStorage.setItem("token", token)
      localStorage.setItem("user", JSON.stringify(userData))
      setUser(userData)
      setIsLoading(false)
      console.log("Auth provider login completed successfully")
    } catch (error) {
      console.error("Error saving to localStorage:", error)
      throw new Error("Failed to save authentication data")
    }
  }, [])

  // Hydration effect - runs once to set hydrated state
  useEffect(() => {
    setIsHydrated(true)
  }, [])

  // Auth initialization effect - only runs after hydration
  useEffect(() => {
    console.log("Auth provider initializing...")

    // Wait for hydration to complete
    if (!isHydrated) {
      console.log("Waiting for hydration to complete...")
      return
    }

    // Check if we're in a browser environment
    if (typeof window === "undefined") {
      console.log("Not in browser environment, skipping auth initialization")
      setIsLoading(false)
      return
    }

    // Check if localStorage is available
    if (typeof localStorage === "undefined") {
      console.error("localStorage is not available")
      setIsLoading(false)
      return
    }

    const token = localStorage.getItem("token")
    const storedUser = localStorage.getItem("user")

    if (token && storedUser) {
      try {
        const userData = JSON.parse(storedUser)
        console.log("Found stored auth data, setting user:", userData.email)
        setUser(userData)
        // Only verify token once on mount
        verifyToken(token)
      } catch (error) {
        console.error("Error parsing stored user data:", error)
        logout()
      }
    } else {
      console.log("No stored auth data found")
      setIsLoading(false)
    }
  }, [isHydrated]) // Only depend on hydration state

  const isAuthenticated = !!user
  const isRecruiter = user?.role === "recruiter"
  const isAthlete = user?.role === "athlete"
  const isApprovedRecruiter = isRecruiter && (user?.isApproved === true || user?.recruiterProfile?.approved === true)

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        isAuthenticated,
        isRecruiter,
        isAthlete,
        isApprovedRecruiter,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
