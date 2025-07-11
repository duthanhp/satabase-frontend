// app/api/link-purchase-to-user/route.ts
import { NextRequest, NextResponse } from "next/server"

const STRAPI_URL = process.env.NEXT_PUBLIC_STRAPI_URL || "http://localhost:1337"
const STRAPI_API_TOKEN = process.env.STRAPI_API_TOKEN

export async function POST(req: NextRequest) {
  const body = await req.json()
  const { stripeSessionId, userId } = body

  if (!stripeSessionId || !userId) {
    return NextResponse.json({ error: "Missing stripeSessionId or userId" }, { status: 400 })
  }

  try {
    // Look up the purchase by session ID
    const res = await fetch(
      `${STRAPI_URL}/api/purchases?filters[stripeSessionId][$eq]=${stripeSessionId}`,
      {
        headers: {
          Authorization: `Bearer ${STRAPI_API_TOKEN}`,
        },
      }
    )

    const json = await res.json()
    const purchase = json?.data?.[0]

    if (!purchase) {
      return NextResponse.json({ error: "Purchase not found" }, { status: 404 })
    }

    const purchaseId = purchase.id

    // Update the purchase to link to the user
    const updateRes = await fetch(`${STRAPI_URL}/api/purchases/${purchaseId}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${STRAPI_API_TOKEN}`,
      },
      body: JSON.stringify({
        data: {
          buyer: userId,
          paymentStatus: "linked", // Optional: status change
        },
      }),
    })

    if (!updateRes.ok) {
      const error = await updateRes.text()
      console.error("Failed to update purchase:", error)
      return NextResponse.json({ error: "Update failed" }, { status: 500 })
    }

    return NextResponse.json({ success: true })
  } catch (err) {
    console.error("Error linking purchase to user:", err)
    return NextResponse.json({ error: "Server error" }, { status: 500 })
  }
}
