import { type NextRequest, NextResponse } from "next/server"
import { STRAPI_URL, STRAPI_API_TOKEN } from "@/lib/constants/server"

// Sanitize pitching stats data to match component schema
function sanitizePitchingStatsData(data: any) {
  console.log("🧹 [SERVER] Sanitizing pitching stats data - before:", data)

  const sanitized = {
    fastballVelocity: data.fastballVelocity === "" ? null : Number.parseFloat(data.fastballVelocity) || null,
    curveball: data.curveball === "" ? null : Number.parseFloat(data.curveball) || null,
    slider: data.slider === "" ? null : Number.parseFloat(data.slider) || null,
    changeup: data.changeup === "" ? null : Number.parseFloat(data.changeup) || null,
    splitter: data.splitter === "" ? null : Number.parseFloat(data.splitter) || null,
    pitchingDate: data.pitchingDate === "" ? null : data.pitchingDate,
  }

  console.log("🧹 [SERVER] Sanitizing pitching stats data - after:", sanitized)
  return sanitized
}

export async function POST(request: NextRequest, { params }: { params: { documentId: string } }) {
  try {
    const { documentId } = params
    const pitchingStatsData = await request.json()

    console.log("🔄 [SERVER] API Route: Starting pitching stats update for documentId:", documentId)
    console.log("⚾ [SERVER] API Route: Raw pitching stats data:", pitchingStatsData)

    // Sanitize the pitching stats data
    const sanitizedStats = sanitizePitchingStatsData(pitchingStatsData)

    // First, get current pitching stats
    const currentResponse = await fetch(`${STRAPI_URL}/api/baseball-athletes/${documentId}?populate=pitching`, {
      headers: {
        Authorization: `Bearer ${STRAPI_API_TOKEN}`,
        "Content-Type": "application/json",
      },
    })

    if (!currentResponse.ok) {
      console.log("💥 [SERVER] API Route: Failed to fetch current data:", currentResponse.status)
      return NextResponse.json(
        { error: `Failed to fetch current data: ${currentResponse.status}` },
        { status: currentResponse.status },
      )
    }

    const currentData = await currentResponse.json()
    const currentPitching = currentData.data?.attributes?.pitching || []

    console.log("⚾ [SERVER] API Route: Current pitching stats:", currentPitching)

    // Add new pitching stats entry to existing array
    const updatedPitching = [...currentPitching, sanitizedStats]

    console.log("⚾ [SERVER] API Route: Updated pitching stats:", updatedPitching)

    // Update with new pitching stats
    const response = await fetch(`${STRAPI_URL}/api/baseball-athletes/${documentId}`, {
      method: "PUT",
      headers: {
        Authorization: `Bearer ${STRAPI_API_TOKEN}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        data: {
          pitching: updatedPitching,
        },
      }),
    })

    if (!response.ok) {
      const errorData = await response.json()
      console.log("💥 [SERVER] API Route: Pitching stats update failed:", errorData)
      return NextResponse.json(
        { error: `Failed to update pitching stats: ${response.status}` },
        { status: response.status },
      )
    }

    const result = await response.json()
    console.log("✅ [SERVER] API Route: Pitching stats update successful")

    return NextResponse.json(result)
  } catch (error) {
    console.error("💥 [SERVER] API Route: Error updating pitching stats:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
