import { type NextRequest, NextResponse } from "next/server"
import { getAthleteByUserDocumentId } from "@/lib/strapi/athlete-client"

export async function GET(request: NextRequest, { params }: { params: { userDocumentId: string } }) {
  try {
    const { userDocumentId } = params

    console.log("🔄 [API] Fetching athlete by user document ID:", userDocumentId)

    const athlete = await getAthleteByUserDocumentId(userDocumentId)

    if (!athlete) {
      console.log("❌ [API] No athlete found for user document ID:", userDocumentId)
      return NextResponse.json({ error: "Athlete not found" }, { status: 404 })
    }

    console.log("✅ [API] Successfully fetched athlete:", athlete.firstName, athlete.lastName)
    return NextResponse.json(athlete)
  } catch (error) {
    console.error("💥 [API] Error fetching athlete by user document ID:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
