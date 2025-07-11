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

const stripe = new Stripe(STRIPE_SECRET_KEY, {
  apiVersion: "2024-06-20",
});

export async function POST(request: NextRequest) {
  try {
    console.log("=== Checkout Session Creation Started ===");

    // Parse request body
    let body;
    try {
      body = await request.json();
      console.log("Request body:", body);
    } catch (parseError) {
      console.error("Failed to parse request body:", parseError);
      return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
    }

    const { membershipTierDocumentId, userDocumentId } = body;

    if (!membershipTierDocumentId || !userDocumentId) {
      console.error("Missing parameters:", { membershipTierDocumentId, userDocumentId });
      return NextResponse.json({ error: "Missing required parameters" }, { status: 400 });
    }

    if (!STRAPI_API_TOKEN || !process.env.STRIPE_SECRET_KEY) {
      console.error("Missing environment variables");
      return NextResponse.json({ error: "Server configuration error" }, { status: 500 });
    }

    console.log("Fetching membership tier:", membershipTierDocumentId);

    const graphqlQuery = `
      query GetMembershipTier($documentId: ID!) {
        membershipTier(documentId: $documentId) {
          stripePriceId
          ticketCredits
          tierName
        }
      }
    `;

    const graphqlResponse = await withTimeout(
      fetch(`${STRAPI_URL}/graphql`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${STRAPI_API_TOKEN}`,
        },
        body: JSON.stringify({
          query: graphqlQuery,
          variables: { documentId: membershipTierDocumentId },
        }),
      }),
      10000
    );

    console.log("GraphQL response status:", graphqlResponse.status);

    if (!graphqlResponse.ok) {
      const errorText = await graphqlResponse.text();
      console.error("GraphQL request failed:", errorText);
      return NextResponse.json({ error: "Failed to fetch membership tier" }, { status: 500 });
    }

    let graphqlData;
    try {
      graphqlData = await graphqlResponse.json();
      console.log("GraphQL response data:", graphqlData);
    } catch (jsonError) {
      console.error("Failed to parse GraphQL response:", jsonError);
      return NextResponse.json({ error: "Invalid response from database" }, { status: 500 });
    }

    if (graphqlData.errors) {
      console.error("GraphQL errors:", graphqlData.errors);
      return NextResponse.json({ error: "Database query failed" }, { status: 500 });
    }

    const tier = graphqlData.data?.membershipTier;
    if (!tier) {
      console.error("Membership tier not found");
      return NextResponse.json({ error: "Membership tier not found" }, { status: 404 });
    }

    if (!tier.stripePriceId) {
      console.error("No Stripe price ID found for tier:", tier);
      return NextResponse.json({ error: "Stripe price ID not configured" }, { status: 500 });
    }

    console.log("Creating Stripe session with price ID:", tier.stripePriceId);

    let session: Stripe.Checkout.Session;
    try {
      session = await withTimeout(
        stripe.checkout.sessions.create({
          payment_method_types: ["card"],
          line_items: [
            {
              price: tier.stripePriceId,
              quantity: 1,
            },
          ],
          mode: "payment",
          allow_promotion_codes: true,
          success_url: `${request.nextUrl.origin}/purchase-success?session_id={CHECKOUT_SESSION_ID}`,
          cancel_url: `${request.nextUrl.origin}/pricing`,
          metadata: {
            userDocumentId,
            membershipTierDocumentId,
            ticketCredits: tier.ticketCredits.toString(),
            source: WEBSITE_SOURCE,
          },
        }),
        10000
      );
      console.log("Stripe session created successfully:", session.id);
    } catch (stripeError) {
      console.error("Stripe session creation failed:", stripeError);
      return NextResponse.json({ error: "Failed to create payment session" }, { status: 500 });
    }

    // Create a "pending" purchase record in Strapi
    try {
      const createPurchaseResponse = await fetch(`${STRAPI_URL}/api/purchases`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${STRAPI_API_TOKEN}`,
        },
        body: JSON.stringify({
          data: {
            stripeSessionId: session.id,
            buyerEmail: session.customer_email || "unknown@example.com", // Will be updated later if needed
            paymentStatus: "pending",
            product: tier.tierName,
          },
        }),
      });

      if (!createPurchaseResponse.ok) {
        const errText = await createPurchaseResponse.text();
        console.error("Failed to create purchase record:", errText);
      } else {
        console.log("Purchase record created in Strapi");
      }
    } catch (purchaseError) {
      console.error("Error posting purchase to Strapi:", purchaseError);
    }

    return NextResponse.json({ sessionId: session.id });
  } catch (error) {
    console.error("=== Unexpected error in checkout session creation ===", error);
    return NextResponse.json(
      {
        error: "Internal server error",
        details: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}
