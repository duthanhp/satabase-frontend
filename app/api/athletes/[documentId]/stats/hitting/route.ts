import { type NextRequest, NextResponse } from "next/server"
import { STRAPI_URL, STRAPI_API_TOKEN } from "@/lib/constants/server"

// Sanitize hitting stats data to match component schema
function sanitizeHittingStatsData(data: any) {
  console.log("🧹 [SERVER] Sanitizing hitting stats data - before:", data)

  const sanitized = {
    exitVelocity: data.exitVelocity === "" ? null : Number.parseFloat(data.exitVelocity) || null,
    time60: data.time60 === "" ? null : Number.parseFloat(data.time60) || null,
    shuttle: data.shuttle === "" ? null : Number.parseFloat(data.shuttle) || null,
    broadJump: data.broadJump === "" ? null : Number.parseFloat(data.broadJump) || null,
    hittingDate: data.hittingDate === "" ? null : data.hittingDate,
  }

  console.log("🧹 [SERVER] Sanitizing hitting stats data - after:", sanitized)
  return sanitized
}

export async function POST(request: NextRequest, { params }: { params: { documentId: string } }) {
  try {
    const { documentId } = params
    const hittingStatsData = await request.json()

    console.log("🔄 [SERVER] API Route: Starting hitting stats update for documentId:", documentId)
    console.log("📊 [SERVER] API Route: Raw hitting stats data:", hittingStatsData)

    // Sanitize the hitting stats data
    const sanitizedStats = sanitizeHittingStatsData(hittingStatsData)

    // First, get current hitting stats
    const currentResponse = await fetch(`${STRAPI_URL}/api/baseball-athletes/${documentId}?populate=hitting`, {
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
    const currentHitting = currentData.data?.attributes?.hitting || []

    console.log("📊 [SERVER] API Route: Current hitting stats:", currentHitting)

    // Add new hitting stats entry to existing array
    const updatedHitting = [...currentHitting, sanitizedStats]

    console.log("📊 [SERVER] API Route: Updated hitting stats:", updatedHitting)

    // Update with new hitting stats
    const response = await fetch(`${STRAPI_URL}/api/baseball-athletes/${documentId}`, {
      method: "PUT",
      headers: {
        Authorization: `Bearer ${STRAPI_API_TOKEN}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        data: {
          hitting: updatedHitting,
        },
      }),
    })

    if (!response.ok) {
      const errorData = await response.json()
      console.log("💥 [SERVER] API Route: Hitting stats update failed:", errorData)
      return NextResponse.json(
        { error: `Failed to update hitting stats: ${response.status}` },
        { status: response.status },
      )
    }

    const result = await response.json()
    console.log("✅ [SERVER] API Route: Hitting stats update successful")

    return NextResponse.json(result)
  } catch (error) {
    console.error("💥 [SERVER] API Route: Error updating hitting stats:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
