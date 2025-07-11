"use client"

import type React from "react"

import { useState } from "react"
import Link from "next/link"
import { useRouter, useSearchParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { PasswordInput } from "@/components/ui/password-input"
import { Label } from "@/components/ui/label"
import Image from "next/image"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useToast } from "@/components/ui/use-toast"
import { register } from "@/lib/strapi/auth"
import { useAuth } from "@/components/auth-provider"

export default function SignupPage() {
  const searchParams = useSearchParams()
  const defaultType = searchParams.get("type") || "athlete"
  const [userType, setUserType] = useState(defaultType)
  const router = useRouter()
  const { toast } = useToast()
  const [isLoading, setIsLoading] = useState(false)
  const { login } = useAuth()

  const [formData, setFormData] = useState({
    athlete: {
      firstName: "",
      lastName: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
    recruiter: {
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      employer: "",
      password: "",
      confirmPassword: "",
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

    const data = formData[role]

    // Validate passwords match
    if (data.password !== data.confirmPassword) {
      toast({
        title: "Passwords don't match",
        description: "Please make sure your passwords match.",
        variant: "destructive",
      })
      setIsLoading(false)
      return
    }

    try {
      // Prepare registration data
      const registrationData = {
        username: `${data.firstName.toLowerCase()}.${data.lastName.toLowerCase()}`,
        email: data.email,
        password: data.password,
        role: role,
        firstName: data.firstName,
        lastName: data.lastName,
        ...(role === "recruiter" && {
          employer: (data as any).employer,
          phone: (data as any).phone,
        }),
      }

      // Register the user
      const response = await register(registrationData)

      // Use the AuthProvider login function instead of direct localStorage
      login(response.jwt, response.user)

      if (role === "recruiter") {
        toast({
          title: "Registration successful",
          description: `Welcome to Statabase, ${data.firstName}! Your recruiter account is pending approval.`,
        })
        // Redirect recruiters to the search athletes page
        router.push("/baseball")
      } else {
        toast({
          title: "Registration successful",
          description: `Welcome to Statabase, ${data.firstName}!`,
        })
        // Redirect athletes to their dashboard
        router.push("/athlete/dashboard")
      }
    } catch (error) {
      console.error("Registration error:", error)
      toast({
        title: "Registration failed",
        description:
          error instanceof Error ? error.message : "There was an error creating your account. Please try again.",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="container flex min-h-screen items-center justify-center py-8">
      <Card className="mx-auto max-w-md w-full">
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
          <CardTitle className="text-2xl font-owners font-normal">Create a Statabase Account</CardTitle>
          <CardDescription>Sign up to create your profile or access athlete information</CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue={userType} className="w-full" onValueChange={(value) => setUserType(value)}>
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
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="athlete-first-name">First Name</Label>
                    <Input
                      id="athlete-first-name"
                      placeholder="John"
                      className="bg-white text-black"
                      value={formData.athlete.firstName}
                      onChange={(e) => handleChange("athlete", "firstName", e.target.value)}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="athlete-last-name">Last Name</Label>
                    <Input
                      id="athlete-last-name"
                      placeholder="Smith"
                      className="bg-white text-black"
                      value={formData.athlete.lastName}
                      onChange={(e) => handleChange("athlete", "lastName", e.target.value)}
                      required
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="athlete-email">Email</Label>
                  <Input
                    id="athlete-email"
                    type="email"
                    placeholder="athlete@example.com"
                    className="bg-white text-black"
                    value={formData.athlete.email}
                    onChange={(e) => handleChange("athlete", "email", e.target.value)}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="athlete-password">Password</Label>
                  <PasswordInput
                    id="athlete-password"
                    placeholder="Create a password"
                    className="bg-white text-black"
                    value={formData.athlete.password}
                    onChange={(e) => handleChange("athlete", "password", e.target.value)}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="athlete-confirm-password">Confirm Password</Label>
                  <PasswordInput
                    id="athlete-confirm-password"
                    placeholder="Confirm your password"
                    className="bg-white text-black"
                    value={formData.athlete.confirmPassword}
                    onChange={(e) => handleChange("athlete", "confirmPassword", e.target.value)}
                    required
                  />
                </div>
                <Button type="submit" className="w-full" disabled={isLoading}>
                  {isLoading ? "Creating Account..." : "Sign up as an Athlete"}
                </Button>
                <p className="text-xs text-muted-foreground text-center">
                  By signing up, you agree to our{" "}
                  <Link href="/terms" className="text-white underline hover:text-white/80">
                    Terms of Service
                  </Link>{" "}
                  and{" "}
                  <Link href="/privacy" className="text-white underline hover:text-white/80">
                    Privacy Policy
                  </Link>
                </p>
              </form>
            </TabsContent>
            <TabsContent value="recruiter">
              <form className="space-y-4 mt-4" onSubmit={(e) => handleSubmit("recruiter", e)}>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="recruiter-first-name">First Name</Label>
                    <Input
                      id="recruiter-first-name"
                      placeholder="Jane"
                      className="bg-white text-black"
                      value={formData.recruiter.firstName}
                      onChange={(e) => handleChange("recruiter", "firstName", e.target.value)}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="recruiter-last-name">Last Name</Label>
                    <Input
                      id="recruiter-last-name"
                      placeholder="Doe"
                      className="bg-white text-black"
                      value={formData.recruiter.lastName}
                      onChange={(e) => handleChange("recruiter", "lastName", e.target.value)}
                      required
                    />
                  </div>
                </div>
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
                  <Label htmlFor="recruiter-phone">Phone Number</Label>
                  <Input
                    id="recruiter-phone"
                    type="tel"
                    placeholder="(555) 123-4567"
                    className="bg-white text-black"
                    value={formData.recruiter.phone}
                    onChange={(e) => handleChange("recruiter", "phone", e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="recruiter-organization">Employer</Label>
                  <Input
                    id="recruiter-organization"
                    placeholder="State University"
                    className="bg-white text-black"
                    value={formData.recruiter.employer}
                    onChange={(e) => handleChange("recruiter", "employer", e.target.value)}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="recruiter-password">Password</Label>
                  <PasswordInput
                    id="recruiter-password"
                    placeholder="Create a password"
                    className="bg-white text-black"
                    value={formData.recruiter.password}
                    onChange={(e) => handleChange("recruiter", "password", e.target.value)}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="recruiter-confirm-password">Confirm Password</Label>
                  <PasswordInput
                    id="recruiter-confirm-password"
                    placeholder="Confirm your password"
                    className="bg-white text-black"
                    value={formData.recruiter.confirmPassword}
                    onChange={(e) => handleChange("recruiter", "confirmPassword", e.target.value)}
                    required
                  />
                </div>
                <Button type="submit" className="w-full" disabled={isLoading}>
                  {isLoading ? "Creating Account..." : "Sign up as a Recruiter"}
                </Button>
                <p className="text-xs text-muted-foreground text-center">
                  By signing up, you agree to our{" "}
                  <Link href="/terms" className="text-white underline hover:text-white/80">
                    Terms of Service
                  </Link>{" "}
                  and{" "}
                  <Link href="/privacy" className="text-white underline hover:text-white/80">
                    Privacy Policy
                  </Link>
                </p>
                <p className="text-xs text-muted-foreground text-center">
                  Recruiter accounts require approval before accessing athlete information. Our team will approve you within a few days of signup.
                </p>
              </form>
            </TabsContent>
          </Tabs>
        </CardContent>
        <CardFooter className="flex flex-col space-y-4">
          <div className="text-center text-sm">
            Already have an account?{" "}
            <Link href="/login" className="text-white underline hover:text-white/80">
              Log in
            </Link>
          </div>
        </CardFooter>
      </Card>
    </div>
  )
}
