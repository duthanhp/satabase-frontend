import { type NextRequest, NextResponse } from "next/server"
import { register } from "@/lib/strapi/auth-server"

export async function POST(request: NextRequest) {
  try {
    const userData = await request.json()

    const result = await register(userData)

    return NextResponse.json(result)
  } catch (error) {
    console.error("Registration API error:", error)
    return NextResponse.json(
      {
        error: error instanceof Error ? error.message : "Registration failed",
      },
      { status: 400 },
    )
  }
}
