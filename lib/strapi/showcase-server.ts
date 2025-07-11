import { executeGraphQL } from "./graphql"

export async function getShowcases() {
  try {
    console.log("=== Server-side Showcases Fetch (GraphQL) ===")

    const query = `
      query GetShowcases {
        showcases(
          sort: "showcaseDate:asc"
        ) {
          documentId
          showcaseLocation
          showcaseDate
          startTime
        }
      }
    `

    console.log("Executing GraphQL query for showcases")

    const data = await executeGraphQL(query)

    const showcases = data.showcases || []
    console.log("Successfully fetched showcases:", showcases.length, "items")

    // Return in the same format as REST API for consistency
    return {
      data: showcases,
    }
  } catch (error) {
    console.error("Error fetching showcases:", error)
    throw error
  }
}

export async function getShowcase(id: string) {
  try {
    const query = `
      query GetShowcase($documentId: ID!) {
        showcase(documentId: $documentId) {
          documentId
          showcaseLocation
          showcaseDate
          startTime
        }
      }
    `

    const data = await executeGraphQL(query, { documentId: id })

    // Return in the same format as REST API for consistency
    return {
      data: data.showcase,
    }
  } catch (error) {
    console.error("Error fetching showcase:", error)
    throw error
  }
}

export async function claimShowcase(showcaseId: string, userToken: string) {
  try {
    // Keep this as REST API call since it's a mutation/action
    const { STRAPI_URL } = await import("../constants/server")
    const url = `${STRAPI_URL}/api/showcases/${showcaseId}/claim`

    const response = await fetch(url, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${userToken}`,
        "Content-Type": "application/json",
      },
    })

    if (!response.ok) {
      const errorText = await response.text()
      throw new Error(`Failed to claim showcase: ${response.status} - ${errorText}`)
    }

    const data = await response.json()
    return data
  } catch (error) {
    console.error("Error claiming showcase:", error)
    throw error
  }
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
