import { type NextRequest, NextResponse } from "next/server"
import { STRAPI_URL, STRAPI_API_TOKEN } from "@/lib/constants/server"

// Sanitize video data to match Strapi component schema
function sanitizeVideoData(data: any) {
  console.log("🧹 [SERVER] Video API: Sanitizing video data - before:", data)

  // Handle the video array from the form
  const videos = data.video || []

  // Filter out empty URLs and ensure proper structure
  const sanitizedVideos = videos
    .filter((video: any) => video.videoUrl && video.videoUrl.trim() !== "")
    .map((video: any) => ({
      videoUrl: video.videoUrl.trim(),
    }))

  console.log("🧹 [SERVER] Video API: Sanitized video data - after:", sanitizedVideos)
  return sanitizedVideos
}

export async function PUT(request: NextRequest, { params }: { params: { documentId: string } }) {
  try {
    const { documentId } = params
    const videoData = await request.json()

    console.log("🔄 [SERVER] Video API: Starting video update for documentId:", documentId)
    console.log("📝 [SERVER] Video API: Raw video data:", videoData)

    // Sanitize the video data
    const sanitizedVideos = sanitizeVideoData(videoData)

    // Update athlete videos using REST API
    const response = await fetch(`${STRAPI_URL}/api/baseball-athletes/${documentId}`, {
      method: "PUT",
      headers: {
        Authorization: `Bearer ${STRAPI_API_TOKEN}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        data: {
          video: sanitizedVideos,
        },
      }),
    })

    if (!response.ok) {
      const errorData = await response.json()
      console.error("💥 [SERVER] Video API: REST request failed:", errorData)
      return NextResponse.json({ error: `Failed to update videos: ${response.status}` }, { status: response.status })
    }

    const result = await response.json()
    console.log("✅ [SERVER] Video API: Video update successful")
    console.log("🎥 [SERVER] Video API: Updated video data:", result.data?.video)

    return NextResponse.json(result)
  } catch (error) {
    console.error("💥 [SERVER] Video API: Error updating videos:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
