/* /app/api/stripe-webhook/route.ts
import { type NextRequest, NextResponse } from "next/server"
import Stripe from "stripe"

const STRIPE_SECRET_KEY = process.env.STRIPE_SECRET_KEY
const STRIPE_WEBHOOK_SECRET = process.env.STRIPE_WEBHOOK_SECRET
const STRAPI_URL = process.env.NEXT_PUBLIC_STRAPI_URL || "http://localhost:1337"
const STRAPI_API_TOKEN = process.env.STRAPI_API_TOKEN
const WEBSITE_SOURCE = "statabase-website"

if (!STRIPE_SECRET_KEY || !STRIPE_WEBHOOK_SECRET || !STRAPI_API_TOKEN) {
  throw new Error("Missing required environment variables")
}

const stripe = new Stripe(STRIPE_SECRET_KEY, {
  apiVersion: "2024-06-20",
})

// Use Stripe's raw body parser
export const config = {
  api: {
    bodyParser: false,
  },
}

async function buffer(readable: ReadableStream<Uint8Array>) {
  const reader = readable.getReader()
  const chunks: Uint8Array[] = []
  while (true) {
    const { done, value } = await reader.read()
    if (done) break
    if (value) chunks.push(value)
  }
  return Buffer.concat(chunks)
}

export async function POST(req: NextRequest) {
  const rawBody = await buffer(req.body!)
  const signature = req.headers.get("stripe-signature")

  if (!signature) {
    return new NextResponse("No signature provided", { status: 400 })
  }

  let event: Stripe.Event
  try {
    event = stripe.webhooks.constructEvent(rawBody, signature!, process.env.STRIPE_WEBHOOK_SECRET)
  } catch (err) {
    console.error("Webhook signature verification failed.", err)
    return new NextResponse("Webhook Error", { status: 400 })
  }

  if (event.type === "checkout.session.completed") {
    const session = event.data.object as Stripe.Checkout.Session

    // Verify this is from our website
    if (!session.metadata?.source || session.metadata.source !== WEBSITE_SOURCE) {
      console.log("Ignoring session from external source", session.id)
      return new NextResponse("OK", { status: 200 })
    }

    const isSuccessful =
      session.payment_status === "paid" ||
      session.payment_status === "no_payment_required" ||
      session.amount_total === 0

    if (!isSuccessful) {
      console.warn("Checkout session not marked successful", session.id)
      return new NextResponse("Ignored unpaid session", { status: 200 })
    }

    // Add retry logic with exponential backoff
    const maxRetries = 3
    let retries = 0
    let success = false

    while (retries < maxRetries && !success) {
      try {
        const response = await fetch(`${STRAPI_URL}/api/purchases`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${STRAPI_API_TOKEN}`,
          },
          body: JSON.stringify({
            data: {
              stripeSessionId: session.id,
              buyerEmail: session.customer_email,
              paymentStatus: "paid",
              product: session.metadata?.membershipTierDocumentId || "unknown",
              // buyer can be linked later via POST /purchases/link
            },
          }),
        })

        if (!response.ok) {
          const text = await response.text()
          console.error(`Attempt ${retries + 1} failed to create purchase in Strapi:`, text)
          if (retries === maxRetries - 1) {
            return new NextResponse("Failed to save purchase after retries", { status: 500 })
          }
          await new Promise((resolve) => setTimeout(resolve, 1000 * Math.pow(2, retries)))
          retries++
          continue
        }

        success = true
        console.log("✅ Purchase saved in Strapi", session.id)
      } catch (err) {
        console.error(`Attempt ${retries + 1} failed with error:`, err)
        if (retries === maxRetries - 1) {
          return new NextResponse("Server error after retries", { status: 500 })
        }
        await new Promise((resolve) => setTimeout(resolve, 1000 * Math.pow(2, retries)))
        retries++
      }
    }
  }

  return new NextResponse("OK", { status: 200 })
}
*/
