import { STRAPI_URL } from "../constants/client"

export async function getShowcases() {
  try {
    const response = await fetch("/api/showcases", {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
      cache: "no-store",
    })

    // Check if response is JSON before parsing
    const contentType = response.headers.get("content-type")
    if (!contentType || !contentType.includes("application/json")) {
      const text = await response.text()
      console.error("Non-JSON response received:", text)
      throw new Error("Server returned non-JSON response")
    }

    if (!response.ok) {
      const errorData = await response.json()
      throw new Error(errorData.details || "Failed to fetch showcases")
    }

    const data = await response.json()
    return data
  } catch (error) {
    console.error("Error fetching showcases:", error)
    throw error
  }
}

export async function getShowcase(id: string) {
  try {
    const response = await fetch(`/api/showcases/${id}`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
      cache: "no-store",
    })

    if (!response.ok) {
      const errorData = await response.json()
      throw new Error(errorData.details || "Failed to fetch showcase")
    }

    const data = await response.json()
    return data
  } catch (error) {
    console.error("Error fetching showcase:", error)
    throw error
  }
}

export async function claimShowcase(showcaseId: string, userToken: string) {
  try {
    const response = await fetch(`${STRAPI_URL}/api/showcases/${showcaseId}/claim`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${userToken}`,
        "Content-Type": "application/json",
      },
    })

    if (!response.ok) {
      const errorData = await response.json()
      throw new Error(errorData.error || "Failed to claim showcase")
    }

    const data = await response.json()
    return data
  } catch (error) {
    console.error("Error claiming showcase:", error)
    throw error
  }
}

// Utility function to check if a showcase date has passed
export function isShowcasePast(showcaseDate: string): boolean {
  if (!showcaseDate) return false

  const [year, month, day] = showcaseDate.split("-").map(Number)
  const showcaseDateTime = new Date(year, month - 1, day)
  const today = new Date()

  // Set today to start of day for comparison
  today.setHours(0, 0, 0, 0)

  return showcaseDateTime < today
}

// Utility functions for date/time formatting
export function formatShowcaseDate(dateString: string): string {
  if (!dateString) {
    return "Date TBD"
  }

  // Parse the date string as UTC to avoid timezone conversion issues
  // Strapi returns dates in YYYY-MM-DD format
  const [year, month, day] = dateString.split("-").map(Number)
  const date = new Date(year, month - 1, day) // month is 0-indexed in JS Date

  // Check if date is valid
  if (isNaN(date.getTime())) {
    return "Invalid Date"
  }

  return date.toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  })
}

export function formatTime(timeString: string): string {
  // Handle null, undefined, or empty timeString
  if (!timeString) {
    return "Time TBD"
  }

  // Handle both full datetime strings and time-only strings
  let date: Date

  if (timeString.includes("T") || timeString.includes(" ")) {
    // Full datetime string
    date = new Date(timeString)
  } else {
    // Time-only string like "14:30:00"
    date = new Date(`1970-01-01T${timeString}`)
  }

  // Check if the date is valid
  if (isNaN(date.getTime())) {
    return "Invalid Time"
  }

  return date.toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  })
}
