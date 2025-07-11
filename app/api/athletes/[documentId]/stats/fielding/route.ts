import { type NextRequest, NextResponse } from "next/server"
import { STRAPI_URL, STRAPI_API_TOKEN } from "@/lib/constants/server"

// Sanitize fielding stats data to match component schema
function sanitizeFieldingStatsData(data: any) {
  console.log("🧹 [SERVER] Sanitizing fielding stats data - before:", data)

  const sanitized = {
    infieldVelocity: data.infieldVelocity === "" ? null : Number.parseFloat(data.infieldVelocity) || null,
    outfieldVelocity: data.outfieldVelocity === "" ? null : Number.parseFloat(data.outfieldVelocity) || null,
    catcherVelocity: data.catcherVelocity === "" ? null : Number.parseFloat(data.catcherVelocity) || null,
    popTime: data.popTime === "" ? null : Number.parseFloat(data.popTime) || null,
    fieldingDate: data.fieldingDate === "" ? null : data.fieldingDate,
  }

  console.log("🧹 [SERVER] Sanitizing fielding stats data - after:", sanitized)
  return sanitized
}

export async function POST(request: NextRequest, { params }: { params: { documentId: string } }) {
  try {
    const { documentId } = params
    const fieldingStatsData = await request.json()

    console.log("🔄 [SERVER] API Route: Starting fielding stats update for documentId:", documentId)
    console.log("🥎 [SERVER] API Route: Raw fielding stats data:", fieldingStatsData)

    // Sanitize the fielding stats data
    const sanitizedStats = sanitizeFieldingStatsData(fieldingStatsData)

    // First, get current fielding stats
    const currentResponse = await fetch(`${STRAPI_URL}/api/baseball-athletes/${documentId}?populate=fielding`, {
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
    const currentFielding = currentData.data?.attributes?.fielding || []

    console.log("🥎 [SERVER] API Route: Current fielding stats:", currentFielding)

    // Add new fielding stats entry to existing array
    const updatedFielding = [...currentFielding, sanitizedStats]

    console.log("🥎 [SERVER] API Route: Updated fielding stats:", updatedFielding)

    // Update with new fielding stats
    const response = await fetch(`${STRAPI_URL}/api/baseball-athletes/${documentId}`, {
      method: "PUT",
      headers: {
        Authorization: `Bearer ${STRAPI_API_TOKEN}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        data: {
          fielding: updatedFielding,
        },
      }),
    })

    if (!response.ok) {
      const errorData = await response.json()
      console.log("💥 [SERVER] API Route: Fielding stats update failed:", errorData)
      return NextResponse.json(
        { error: `Failed to update fielding stats: ${response.status}` },
        { status: response.status },
      )
    }

    const result = await response.json()
    console.log("✅ [SERVER] API Route: Fielding stats update successful")

    return NextResponse.json(result)
  } catch (error) {
    console.error("💥 [SERVER] API Route: Error updating fielding stats:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
