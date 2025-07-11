import { NextResponse } from "next/server"

const STRAPI_URL = process.env.NEXT_PUBLIC_STRAPI_URL || "http://localhost:1337"
const STRAPI_API_TOKEN = process.env.STRAPI_API_TOKEN

export async function GET() {
  try {
    console.log("=== Athletes API Debug ===")
    console.log("STRAPI_URL:", STRAPI_URL)
    console.log("STRAPI_API_TOKEN exists:", !!STRAPI_API_TOKEN)

    if (!STRAPI_API_TOKEN) {
      console.error("STRAPI_API_TOKEN is not configured")
      return NextResponse.json(
        {
          error: "Server configuration error",
          details: "STRAPI_API_TOKEN environment variable is missing",
        },
        { status: 500 },
      )
    }

    const url = `${STRAPI_URL}/api/baseball-athletes?populate=*`
    console.log("Fetching from URL:", url)

    const response = await fetch(url, {
      headers: {
        Authorization: `Bearer ${STRAPI_API_TOKEN}`,
        "Content-Type": "application/json",
      },
      // Add cache control for better performance
      next: { revalidate: 60 }, // Cache for 60 seconds
    })

    console.log("Strapi response status:", response.status)
    console.log("Strapi response headers:", Object.fromEntries(response.headers.entries()))

    if (!response.ok) {
      const errorText = await response.text()
      console.error(`Strapi API error: ${response.status}`, errorText)
      return NextResponse.json(
        {
          error: `Failed to fetch athletes: ${response.status}`,
          details: errorText,
          url: url,
        },
        { status: response.status },
      )
    }

    const data = await response.json()
    console.log("Successfully fetched athletes:", data.data?.length || 0, "items")
    return NextResponse.json(data)
  } catch (error) {
    console.error("Error fetching athletes:", error)
    return NextResponse.json(
      {
        error: "Internal server error",
        details: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 },
    )
  }
}
