import { type NextRequest, NextResponse } from "next/server"

export async function GET(request: NextRequest, { params }: { params: { slug: string } }) {
  try {
    const { slug } = params

    if (!slug) {
      return NextResponse.json({ error: "Slug parameter is required" }, { status: 400 })
    }

    // Query Strapi using the WebTools slug structure
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_STRAPI_URL}/api/baseball-athletes?filters[url_alias][url_path][$eq]=${slug}&populate=url_alias`,
      {
        headers: {
          Authorization: `Bearer ${process.env.STRAPI_API_TOKEN}`,
          "Content-Type": "application/json",
        },
        cache: "no-store",
      },
    )

    if (!response.ok) {
      console.error("Strapi API error:", response.status, response.statusText)
      return NextResponse.json({ error: "Failed to fetch athlete from Strapi" }, { status: response.status })
    }

    const data = await response.json()

    if (!data.data || data.data.length === 0) {
      return NextResponse.json({ error: "Athlete not found" }, { status: 404 })
    }

    // Return the first (and should be only) athlete found
    return NextResponse.json({
      success: true,
      data: data.data[0],
    })
  } catch (error) {
    console.error("Error in athlete by-slug API route:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
