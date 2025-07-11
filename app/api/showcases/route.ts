import { NextResponse } from "next/server"
import { getShowcases } from "@/lib/strapi/showcase-server"

export async function GET() {
  try {
    console.log("=== Showcases API Debug ===")

    const data = await getShowcases()
    console.log("Successfully fetched showcases:", data.data?.length || 0, "items")

    return NextResponse.json(data)
  } catch (error) {
    console.error("Error in showcases API route:", error)

    // Always return JSON, even for errors
    return NextResponse.json(
      {
        error: "Failed to fetch showcases",
        details: error instanceof Error ? error.message : "Unknown error",
        data: null,
      },
      { status: 500 },
    )
  }
}
