import { type NextRequest, NextResponse } from "next/server";
import Stripe from "stripe";
import { WEBSITE_SOURCE } from "@/lib/constants";

// Add timeout wrapper
function withTimeout<T>(promise: Promise<T>, timeoutMs: number): Promise<T> {
  return Promise.race([
    promise,
    new Promise<never>((_, reject) =>
      setTimeout(() => reject(new Error(`Request timed out after ${timeoutMs}ms`)), timeoutMs),
    ),
  ]);
}

const STRIPE_SECRET_KEY = process.env.STRIPE_SECRET_KEY
const STRIPE_PUBLISHABLE_KEY = process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY
const STRAPI_URL = process.env.NEXT_PUBLIC_STRAPI_URL || "http://localhost:1337"
const STRAPI_API_TOKEN = process.env.STRAPI_API_TOKEN

if (!STRIPE_SECRET_KEY || !STRIPE_PUBLISHABLE_KEY || !STRAPI_API_TOKEN) {
  throw new Error("Missing required environment variables")
}

const stripe = new Stripe(STRIPE_SECRET_KEY);

export async function POST(request: NextRequest) {
  try {
    let body;
    try {
      body = await request.json();
    } catch (parseError) {
      return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
    }
    const { stripePriceId, userEmail, isRecurring } = body;
    if (!stripePriceId || !userEmail) {
      return NextResponse.json({ error: "Missing required parameters" }, { status: 400 });
    }

    // 1. Find or create Stripe customer by email
    let customerId: string | undefined;
    const customers = await stripe.customers.list({ email: userEmail, limit: 1 });
    if (customers.data.length > 0) {
      customerId = customers.data[0].id;
    } else {
      const customer = await stripe.customers.create({ email: userEmail });
      customerId = customer.id;
    }

    // 2. If recurring, check for existing subscription and update if needed
    let session: Stripe.Checkout.Session;
    try {
      const mode = isRecurring ? "subscription" : "payment";
      let subscriptionId: string | undefined;
      if (isRecurring) {
        // Find active/incomplete subscriptions for this customer
        const subscriptions = await stripe.subscriptions.list({ customer: customerId, status: 'all', limit: 10 });
        const existingSub = subscriptions.data.find(sub => sub.status === 'active' || sub.status === 'incomplete');
        if (existingSub) {
          subscriptionId = existingSub.id;
          // Update subscription to new price if needed
          const currentPriceId = existingSub.items.data[0]?.price.id;
          if (currentPriceId !== stripePriceId) {
            await stripe.subscriptions.update(existingSub.id, {
              items: [{ id: existingSub.items.data[0].id, price: stripePriceId }],
              cancel_at_period_end: false,
              proration_behavior: 'create_prorations',
            });
          }
        }
      }
      session = await stripe.checkout.sessions.create({
        payment_method_types: ["card"],
        line_items: [
          {
            price: stripePriceId,
            quantity: 1,
          },
        ],
        mode,
        customer: customerId,
        allow_promotion_codes: true,
        success_url: `${request.nextUrl.origin}/purchase-success?session_id={CHECKOUT_SESSION_ID}`,
        cancel_url: `${request.nextUrl.origin}/pricing`,
        metadata: {
          source: WEBSITE_SOURCE,
        },
      });
    } catch (stripeError) {
      console.error("Stripe error:", stripeError);
      return NextResponse.json({ error: "Failed to create payment session" }, { status: 500 });
    }
    return NextResponse.json({ sessionId: session.id });
  } catch (err) {
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
