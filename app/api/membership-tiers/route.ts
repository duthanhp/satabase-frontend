import { NextResponse } from "next/server"

const STRAPI_URL = process.env.NEXT_PUBLIC_STRAPI_URL || "http://localhost:1337"
const STRAPI_API_TOKEN = process.env.STRAPI_API_TOKEN

export async function GET() {
  try {
    console.log("=== Membership Tiers API Debug ===")
    console.log("STRAPI_URL:", STRAPI_URL)
    console.log("STRAPI_API_TOKEN exists:", !!STRAPI_API_TOKEN)

    const query = `
      query MembershipTiers {
        membershipTiers {
          documentId
          tierName
          ticketCredits
          price
          stripePriceId
          createdAt
          updatedAt
          publishedAt
        }
      }
    `

    const url = `${STRAPI_URL}/graphql`
    console.log("Fetching from GraphQL URL:", url)

    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(STRAPI_API_TOKEN && { Authorization: `Bearer ${STRAPI_API_TOKEN}` }),
      },
      body: JSON.stringify({
        query,
      }),
    })

    console.log("GraphQL response status:", response.status)

    if (!response.ok) {
      const errorText = await response.text()
      console.error("GraphQL response not ok:", response.status, response.statusText, errorText)
      return NextResponse.json(
        {
          error: `Failed to fetch membership tiers: ${response.status}`,
          details: errorText,
          url: url,
          hasToken: !!STRAPI_API_TOKEN,
        },
        { status: response.status },
      )
    }

    const data = await response.json()
    console.log("GraphQL response data:", data)

    if (data.errors) {
      console.error("GraphQL errors:", data.errors)
      return NextResponse.json(
        {
          error: `GraphQL errors: ${JSON.stringify(data.errors)}`,
          details: data.errors,
        },
        { status: 400 },
      )
    }

    // Transform the response to match the expected format
    return NextResponse.json({
      data: data.data?.membershipTiers || [],
    })
  } catch (error) {
    console.error("Error fetching membership tiers:", error)
    return NextResponse.json(
      {
        error: "Failed to fetch membership tiers",
        details: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 },
    )
  }
}
