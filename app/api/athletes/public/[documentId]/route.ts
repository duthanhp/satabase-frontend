import { type NextRequest, NextResponse } from "next/server"
import { STRAPI_URL, STRAPI_API_TOKEN } from "@/lib/constants/server"

export async function GET(request: NextRequest, { params }: { params: { documentId: string } }) {
  try {
    if (!STRAPI_API_TOKEN) {
      console.error("STRAPI_API_TOKEN is not configured")
      return NextResponse.json({ error: "Server configuration error" }, { status: 500 })
    }

    const { documentId } = params

    // Get athlete by documentId using REST API with full population
    const response = await fetch(
      `${STRAPI_URL}/api/baseball-athletes?filters[baseballAthleteUser][documentId][$eq]=${documentId}&populate=*`,
      {
        headers: {
          Authorization: `Bearer ${STRAPI_API_TOKEN}`,
          "Content-Type": "application/json",
        },
        cache: "no-store",
      },
    )

    if (!response.ok) {
      console.error("Athlete fetch failed:", response.status)
      return NextResponse.json({ error: `Failed to fetch athlete: ${response.status}` }, { status: response.status })
    }

    const data = await response.json()

    if (data.data && data.data.length > 0) {
      const athlete = data.data[0]

      // Transform the data structure to match what the public pages expect
      const publicAthlete = {
        id: athlete.id,
        documentId: athlete.documentId,
        firstName: athlete.firstName,
        lastName: athlete.lastName,
        athletePhone: athlete.athletePhone,
        birthday: athlete.birthday,
        weight: athlete.weight,
        bats: athlete.bats,
        throws: athlete.throws,
        gpa: athlete.gpa,
        act: athlete.act,
        sat: athlete.sat,
        highSchool: athlete.highSchool,
        college: athlete.college,
        collegeDate: athlete.collegeDate,
        collegeType: athlete.collegeType,
        state: athlete.state,
        positions: athlete.positions,
        verified: athlete.verified,
        createdAt: athlete.createdAt,
        updatedAt: athlete.updatedAt,
        publishedAt: athlete.publishedAt,
        instagramUrl: athlete.instagramUrl,
        gamechangerUrl: athlete.gamechangerUrl,
        facebookUrl: athlete.facebookUrl,
        YoutubeUrl: athlete.YoutubeUrl,
        contactEmail: athlete.contactEmail,
        biography: athlete.biography,
        gradYear: athlete.gradYear,
        city: athlete.city,
        playerHeight: athlete.playerHeight,
        hitting: athlete.hitting || [],
        fielding: athlete.fielding || [],
        pitching: athlete.pitching || [],
        video: athlete.video || [],
      }

      return NextResponse.json({
        success: true,
        data: publicAthlete
      })
    }

    return NextResponse.json({
      success: false,
      error: "No athlete found"
    })
  } catch (error) {
    console.error("Error fetching athlete:", error)
    return NextResponse.json({ 
      success: false,
      error: "Failed to fetch athlete"
    }, { status: 500 })
  }
}
