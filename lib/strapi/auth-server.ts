"use server"

import { STRAPI_URL } from "../constants/server"
import { createAthleteProfileWithToken } from "./athlete-server"
import { createRecruiterProfileWithToken } from "./recruiter"

export async function register(userData: {
  username: string
  email: string
  password: string
  role: string
  firstName: string
  lastName: string
  employer?: string
  phone?: string
  contactEmail?: string
}) {
  try {
    console.log("🔗 Using STRAPI_URL:", STRAPI_URL)

    const authResponse = await fetch(`${STRAPI_URL}/api/auth/local/register`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        username: userData.username,
        email: userData.email,
        password: userData.password,
      }),
    })

    if (!authResponse.ok) {
      const error = await authResponse.json()
      console.error("Strapi registration error response:", error)
      throw new Error(error?.error?.message || "Registration failed")
    }

    const authData = await authResponse.json()

    if (userData.role === "athlete") {
      const profileData = await createAthleteProfileWithToken(authData.jwt, authData.user.documentId, {
        firstName: userData.firstName,
        lastName: userData.lastName,
        contactEmail: userData.contactEmail || userData.email,
      })
      authData.user.athleteProfile = profileData.data
      authData.user.role = "athlete"
    } else if (userData.role === "recruiter") {
      const profileData = await createRecruiterProfileWithToken(authData.jwt, authData.user.documentId, {
        firstName: userData.firstName,
        lastName: userData.lastName,
        employer: userData.employer || "",
        phone: userData.phone || "",
      })
      authData.user.recruiterProfile = profileData.data
      authData.user.role = "recruiter"
    }

    // COMMENTED OUT TO FIX LOCALSTORAGE ERROR
    // await linkStripePurchaseIfAvailable(authData.user)
    console.log("🚧 Stripe linking skipped during registration")

    return authData
  } catch (error) {
    console.error("Registration error:", error)
    throw error
  }
}
