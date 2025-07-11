"use client"

import type React from "react"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { PasswordInput } from "@/components/ui/password-input"
import { Label } from "@/components/ui/label"
import Image from "next/image"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useToast } from "@/components/ui/use-toast"
import { login } from "@/lib/strapi/auth"
import { useAuth } from "@/components/auth-provider"

export default function LoginPage() {
  const router = useRouter()
  const { toast } = useToast()
  const { login: authLogin } = useAuth()
  const [isLoading, setIsLoading] = useState(false)
  const [formData, setFormData] = useState({
    athlete: {
      email: "",
      password: "",
    },
    recruiter: {
      email: "",
      password: "",
    },
  })

  const handleChange = (role: "athlete" | "recruiter", field: string, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [role]: {
        ...prev[role],
        [field]: value,
      },
    }))
  }

  const handleSubmit = async (role: "athlete" | "recruiter", e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    try {
      const data = formData[role]
      const response = await login(data.email, data.password)

      // Store the JWT token and user data
      authLogin(response.jwt, response.user)

      toast({
        title: "Login successful",
        description: `Welcome back, ${response.user.firstName || response.user.email}!`,
      })

      // Redirect based on role
      if (response.user.role === "athlete") {
        router.push("/athlete/dashboard") // Changed from "/athlete/dashboard" to "/athlete/dashboard"
      } else if (response.user.role === "recruiter") {
        if (response.user.isApproved) {
          router.push("/baseball")
        } else {
          router.push("/baseball")
          toast({
            title: "Account pending approval",
            description: "Your recruiter account is pending approval. You'll be notified once approved.",
            variant: "default",
          })
        }
      } else {
        router.push("/")
      }
    } catch (error) {
      console.error("Login error:", error)
      toast({
        title: "Login failed",
        description: error instanceof Error ? error.message : "Invalid email or password. Please try again.",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="container flex h-screen items-center justify-center">
      <Card className="mx-auto max-w-md">
        <CardHeader className="space-y-2 text-center">
          <div className="flex justify-center">
            <Image
              src="https://statabase.b-cdn.net/logo%20wordmark%20white.svg"
              alt="Statabase"
              width={120}
              height={32}
              className="h-10 w-auto"
            />
          </div>
          <CardTitle className="text-2xl font-owners font-normal">Welcome back to Statabase</CardTitle>
          <CardDescription>Log in to your account to access your profile or view athlete information</CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="athlete" className="w-full">
            <TabsList className="grid w-full grid-cols-2 bg-muted">
              <TabsTrigger value="athlete" className="data-[state=active]:bg-[#0A50D3] data-[state=active]:text-white">
                Athlete
              </TabsTrigger>
              <TabsTrigger
                value="recruiter"
                className="data-[state=active]:bg-[#0A50D3] data-[state=active]:text-white"
              >
                Recruiter
              </TabsTrigger>
            </TabsList>
            <TabsContent value="athlete">
              <form className="space-y-4 mt-4" onSubmit={(e) => handleSubmit("athlete", e)}>
                <div className="space-y-2">
                  <Label htmlFor="athlete-email">Email</Label>
                  <Input
                    id="athlete-email"
                    type="email"
                    placeholder="john.doe@example.com"
                    className="bg-white text-black"
                    value={formData.athlete.email}
                    onChange={(e) => handleChange("athlete", "email", e.target.value)}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="athlete-password">Password</Label>
                    <Link href="/forgot-password" className="text-xs text-white underline hover:text-white/80">
                      Forgot password?
                    </Link>
                  </div>
                  <PasswordInput
                    id="athlete-password"
                    placeholder="Enter your password"
                    className="bg-white text-black"
                    value={formData.athlete.password}
                    onChange={(e) => handleChange("athlete", "password", e.target.value)}
                    required
                  />
                </div>
                <Button type="submit" className="w-full" disabled={isLoading}>
                  {isLoading ? "Logging in..." : "Log in as an Athlete"}
                </Button>
              </form>
            </TabsContent>
            <TabsContent value="recruiter">
              <form className="space-y-4 mt-4" onSubmit={(e) => handleSubmit("recruiter", e)}>
                <div className="space-y-2">
                  <Label htmlFor="recruiter-email">Email</Label>
                  <Input
                    id="recruiter-email"
                    type="email"
                    placeholder="recruiter@example.com"
                    className="bg-white text-black"
                    value={formData.recruiter.email}
                    onChange={(e) => handleChange("recruiter", "email", e.target.value)}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="recruiter-password">Password</Label>
                    <Link href="/forgot-password" className="text-xs text-white underline hover:text-white/80">
                      Forgot password?
                    </Link>
                  </div>
                  <PasswordInput
                    id="recruiter-password"
                    placeholder="Enter your password"
                    className="bg-white text-black"
                    value={formData.recruiter.password}
                    onChange={(e) => handleChange("recruiter", "password", e.target.value)}
                    required
                  />
                </div>
                <Button type="submit" className="w-full" disabled={isLoading}>
                  {isLoading ? "Logging in..." : "Log in as a Recruiter"}
                </Button>
              </form>
            </TabsContent>
          </Tabs>
        </CardContent>
        <CardFooter className="flex flex-col space-y-4">
          <div className="text-center text-sm">
            Don't have an account?{" "}
            <Link href="/signup" className="text-white underline hover:text-white/80">
              Sign up
            </Link>
          </div>
        </CardFooter>
      </Card>
    </div>
  )
}
