import { type NextRequest, NextResponse } from "next/server"
import { STRAPI_API_TOKEN, STRAPI_URL } from "@/lib/constants/server"

export async function POST(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const authHeader = request.headers.get("authorization")
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const userToken = authHeader.split(" ")[1]

    // First, get the current user to extract their ID
    const userResponse = await fetch(`${STRAPI_URL}/api/users/me`, {
      headers: {
        Authorization: `Bearer ${userToken}`,
        "Content-Type": "application/json",
      },
    })

    if (!userResponse.ok) {
      return NextResponse.json({ error: "Invalid user token" }, { status: 401 })
    }

    const userData = await userResponse.json()
    const userId = userData.id

    // Get the current showcase to check attendees
    const showcaseResponse = await fetch(`${STRAPI_URL}/api/showcases/${params.id}?populate=attendees`, {
      headers: {
        Authorization: `Bearer ${STRAPI_API_TOKEN}`,
        "Content-Type": "application/json",
      },
    })

    if (!showcaseResponse.ok) {
      return NextResponse.json({ error: "Showcase not found" }, { status: 404 })
    }

    const showcaseData = await showcaseResponse.json()
    const showcase = showcaseData.data

    // Check if user is already registered
    const isAlreadyRegistered = showcase.attendees?.some((attendee: any) => attendee.id === userId)
    if (isAlreadyRegistered) {
      return NextResponse.json({ error: "Already registered for this showcase" }, { status: 400 })
    }

    // Check if showcase is full
    const currentAttendees = showcase.attendees?.length || 0
    if (currentAttendees >= showcase.availableTickets) {
      return NextResponse.json({ error: "Showcase is full" }, { status: 400 })
    }

    // Add user to showcase attendees
    const currentAttendeeIds = showcase.attendees?.map((attendee: any) => attendee.id) || []
    const updatedAttendeeIds = [...currentAttendeeIds, userId]

    const updateResponse = await fetch(`${STRAPI_URL}/api/showcases/${params.id}`, {
      method: "PUT",
      headers: {
        Authorization: `Bearer ${STRAPI_API_TOKEN}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        data: {
          attendees: updatedAttendeeIds,
        },
      }),
    })

    if (!updateResponse.ok) {
      const errorData = await updateResponse.json()
      return NextResponse.json({ error: "Failed to register for showcase", details: errorData }, { status: 500 })
    }

    const updatedShowcase = await updateResponse.json()
    return NextResponse.json({ success: true, data: updatedShowcase })
  } catch (error) {
    console.error("Error claiming showcase:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
