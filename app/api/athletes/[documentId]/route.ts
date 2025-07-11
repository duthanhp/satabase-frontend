import { type NextRequest, NextResponse } from "next/server"
import { STRAPI_URL, STRAPI_API_TOKEN } from "@/lib/constants/server"

// Sanitize profile data to match Strapi schema
function sanitizeProfileData(data: any) {
  // Map positions: "Pitcher" -> "LHP"/"RHP" based on throws
  const mapPositions = (positions: string[], throws: string) => {
    if (!positions) return []

    return positions.map((position) => {
      if (position === "Pitcher") {
        return throws === "Left" ? "LHP" : "RHP"
      }
      return position
    })
  }

  const sanitized = {
    firstName: data.firstName || null,
    lastName: data.lastName || null,
    contactEmail: data.contactEmail || null,
    athletePhone: data.athletePhone === "" ? null : data.athletePhone,
    birthday: data.birthday === "" ? null : data.birthday,
    gradYear: data.gradYear === "" ? null : Number.parseInt(data.gradYear) || null,
    highSchool: data.highSchool === "" ? null : data.highSchool,
    city: data.city === "" ? null : data.city,
    state: data.state === "" ? null : data.state,
    playerHeight: data.playerHeight === "" ? null : data.playerHeight,
    weight: data.weight === "" ? null : Number.parseInt(data.weight) || null,
    positions: mapPositions(data.positions, data.throws),
    bats: data.bats === "" ? null : data.bats,
    throws: data.throws === "" ? null : data.throws,
    gpa: data.gpa === "" ? null : Number.parseFloat(data.gpa) || null,
    act: data.act === "" ? null : Number.parseInt(data.act) || null,
    sat: data.sat === "" ? null : Number.parseInt(data.sat) || null,
    college: data.college === "" ? null : data.college,
    collegeDate: data.collegeDate === "" ? null : data.collegeDate,
    collegeType: data.collegeType === "" ? null : data.collegeType,
    biography: data.biography === "" ? null : data.biography,
    instagramUrl: data.instagramUrl === "" ? null : data.instagramUrl,
    gamechangerUrl: data.gamechangerUrl === "" ? null : data.gamechangerUrl,
    facebookUrl: data.facebookUrl === "" ? null : data.facebookUrl,
    YoutubeUrl: data.YoutubeUrl === "" ? null : data.YoutubeUrl,
  }

  return sanitized
}

export async function PUT(request: NextRequest, { params }: { params: { documentId: string } }) {
  try {
    const { documentId } = params
    const profileData = await request.json()

    // Sanitize the data before sending to Strapi
    const sanitizedData = sanitizeProfileData(profileData)

    // Update athlete profile using REST API
    const response = await fetch(`${STRAPI_URL}/api/baseball-athletes/${documentId}`, {
      method: "PUT",
      headers: {
        Authorization: `Bearer ${STRAPI_API_TOKEN}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        data: sanitizedData,
      }),
    })

    if (!response.ok) {
      const errorData = await response.json()
      console.error("Profile update failed:", errorData)
      return NextResponse.json({ error: `Failed to update profile: ${response.status}` }, { status: response.status })
    }

    const result = await response.json()
    return NextResponse.json(result)
  } catch (error) {
    console.error("Error updating athlete profile:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

export async function GET(request: NextRequest, { params }: { params: { documentId: string } }) {
  try {
    const { documentId } = params

    // Get athlete by documentId using REST API with full population
    const response = await fetch(
      `${STRAPI_URL}/api/baseball-athletes?filters[baseballAthleteUser][documentId][$eq]=${documentId}&populate=*`,
      {
        headers: {
          Authorization: `Bearer ${STRAPI_API_TOKEN}`,
          "Content-Type": "application/json",
        },
      },
    )

    if (!response.ok) {
      console.error("Athlete fetch failed:", response.status)
      return NextResponse.json({ error: `Failed to fetch athlete: ${response.status}` }, { status: response.status })
    }

    const data = await response.json()

    if (data.data && data.data.length > 0) {
      const athlete = data.data[0]

      // Transform the data structure to match what the dashboard expects
      const transformedAthlete = {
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

      return NextResponse.json(transformedAthlete)
    }

    return NextResponse.json(null)
  } catch (error) {
    console.error("Error fetching athlete:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
