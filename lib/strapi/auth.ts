import { STRAPI_URL } from "../constants/client"

export async function register(userData: {
  username: string
  email: string
  password: string
  role: string
  firstName: string
  lastName: string
  organization?: string
  phone?: string
  contactEmail?: string
}) {
  try {
    const response = await fetch("/api/auth/register", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(userData),
    })

    if (!response.ok) {
      const error = await response.json()
      throw new Error(error.error || "Registration failed")
    }

    return await response.json()
  } catch (error) {
    console.error("Registration error:", error)
    throw error
  }
}

export async function login(identifier: string, password: string) {
  try {
    // Step 1: Authenticate with Strapi
    const loginResponse = await fetch(`${STRAPI_URL}/api/auth/local`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        identifier,
        password,
      }),
    })

    if (!loginResponse.ok) {
      const error = await loginResponse.json()
      throw new Error(error.message || "Login failed")
    }

    const authData = await loginResponse.json()

    // Step 2: Fetch complete user data with populated relations
    console.log("Fetching complete user data with relations...")
    const userResponse = await fetch(
      `${STRAPI_URL}/api/users/me?populate[baseballDetails]=*&populate[membership]=*&populate[recruiterDetails]=*`,
      {
        headers: {
          Authorization: `Bearer ${authData.jwt}`,
        },
      },
    )

    if (!userResponse.ok) {
      console.error("Failed to fetch complete user data:", userResponse.status)
      throw new Error("Failed to fetch user profile data")
    }

    const completeUserData = await userResponse.json()
    console.log("Complete user data fetched:", {
      email: completeUserData.email,
      hasBaseballDetails: !!completeUserData.baseballDetails,
      hasRecruiterDetails: !!completeUserData.recruiterDetails,
    })

    // Step 3: Set role and profile properties based on relations
    if (completeUserData.baseballDetails) {
      completeUserData.role = "athlete"
      completeUserData.athleteProfile = completeUserData.baseballDetails
      console.log("User role set to: athlete")
    } else if (completeUserData.recruiterDetails) {
      completeUserData.role = "recruiter"
      completeUserData.recruiterProfile = completeUserData.recruiterDetails
      completeUserData.isApproved = completeUserData.recruiterDetails.approved || false
      console.log("User role set to: recruiter", { isApproved: completeUserData.isApproved })
    } else {
      completeUserData.role = "user"
      console.log("User role set to: user")
    }

    // Step 4: Return auth data with complete user information
    const result = {
      jwt: authData.jwt,
      user: completeUserData,
    }

    // COMMENTED OUT TO FIX LOCALSTORAGE ERROR
    // await linkStripePurchaseIfAvailable(result.user)
    console.log("🚧 Stripe linking skipped during login")

    return result
  } catch (error) {
    console.error("Login error:", error)
    throw error
  }
}

export async function getCurrentUser(jwt: string) {
  const response = await fetch(`${STRAPI_URL}/api/users/me?populate=*`, {
    headers: {
      Authorization: `Bearer ${jwt}`,
    },
  })

  if (!response.ok) {
    throw new Error("Failed to fetch current user")
  }

  return response.json()
}
