// /app/api/stripe-webhook/route.ts
import { type NextRequest, NextResponse } from "next/server"
import Stripe from "stripe"

const STRIPE_SECRET_KEY = process.env.STRIPE_SECRET_KEY
const STRIPE_WEBHOOK_SECRET = process.env.STRIPE_WEBHOOK_SECRET
const STRAPI_URL = process.env.NEXT_PUBLIC_STRAPI_URL || "http://localhost:1337"
const STRAPI_API_TOKEN = process.env.STRAPI_API_TOKEN

const TIER_NAME_DASHBOARD_ID_MAP = {
  "All-Star Membership - Annual Payment": "7",
  "All-Star Membership - Monthly Payment": "13",
  "Free": "17",
  "Single Showcase Ticket": "1",
  "Starter Membership - Annual Payment": "5",
  "Starter Membership - Monthly Payment": "15",
  "Verified Profile Pack": "3"
};


if (!STRIPE_SECRET_KEY || !STRIPE_WEBHOOK_SECRET || !STRAPI_API_TOKEN) {
  throw new Error("Missing required environment variables")
}

const stripe = new Stripe(STRIPE_SECRET_KEY, {
  apiVersion: "2025-06-30.basil",
})

// Use Stripe's raw body parser
export const routeSegmentConfig = {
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

export async function GET() {
  return new NextResponse("Method Not Allowed", { status: 405 })
}

export async function POST(req: NextRequest) {
  const rawBody = await buffer(req.body!)
  const signature = req.headers.get("stripe-signature")

  if (!signature) {
    return new NextResponse("No signature provided", { status: 400 })
  }

  let event: Stripe.Event
  try {
    event = stripe.webhooks.constructEvent(rawBody, signature, STRIPE_WEBHOOK_SECRET!)
  } catch (err) {
    console.error("Webhook signature verification failed.", err)
    return new NextResponse("Webhook Error", { status: 400 })
  }

  // --- SUBSCRIPTION EVENTS ---
  if (
    event.type === "customer.subscription.created" ||
    event.type === "customer.subscription.updated" ||
    event.type === "customer.subscription.deleted"
  ) {
    const subscription = event.data.object as Stripe.Subscription
    let customerEmail: string | undefined = undefined
    // Try to get email from subscription or customer object
    if (typeof subscription.customer === "string") {
      // Fetch customer from Stripe API
      try {
        const customerResponse = await stripe.customers.retrieve(subscription.customer)
        if (
          typeof customerResponse !== "string" &&
          "email" in customerResponse &&
          customerResponse.email
        ) {
          customerEmail = customerResponse.email
        }
      } catch (err) {
        console.error("Failed to fetch customer from Stripe", err)
      }
    } else if (subscription.customer && (subscription.customer as any).email) {
      customerEmail = (subscription.customer as any).email
    }
    if (!customerEmail) {
      console.error("No customer email found for subscription", subscription.id)
      return new NextResponse("No customer email", { status: 200 })
    }
    // Look up user in Strapi by email
    const userRes = await fetch(`${STRAPI_URL}/api/users?filters[email][$eq]=${encodeURIComponent(customerEmail)}`, {
      headers: {
        Authorization: `Bearer ${STRAPI_API_TOKEN}`,
      },
    })
    const users = await userRes.json()
    const user = Array.isArray(users) ? users[0] : users?.data?.[0]
    if (!user || !user.id) {
      console.error("User not found in Strapi for email", customerEmail)
      return new NextResponse("User not found", { status: 200 })
    }

    const currentCredits = user.showcaseCredits ?? 0;
    let updatedCredits = currentCredits;
    // Find membership tier by price id
    let membershipTierId: string | undefined = undefined
    const priceId = subscription.items.data[0]?.price?.id
    if (priceId) {
      const tierRes = await fetch(`${STRAPI_URL}/api/membership-tiers?filters[stripePriceId][$eq]=${encodeURIComponent(priceId)}`, {
        headers: {
          Authorization: `Bearer ${STRAPI_API_TOKEN}`,
        },
      })
      const tiers = await tierRes.json()
      const tier = tiers?.data?.[0]
      console.log(tier);
      if (tier && tier.id) {
        membershipTierId = TIER_NAME_DASHBOARD_ID_MAP[tier.tierName as keyof typeof TIER_NAME_DASHBOARD_ID_MAP]
      }

      updatedCredits = currentCredits + (tier?.ticketCredits ?? 0);
    }

    // Update or remove membership relation
    const latestSubscription = await stripe.subscriptions.retrieve(subscription.id, {
      expand: ['latest_invoice', 'customer'],
    });

    let currentPeriodEnd = (latestSubscription as any).current_period_end;

    if (!currentPeriodEnd && latestSubscription.latest_invoice && typeof latestSubscription.latest_invoice !== 'string' && latestSubscription.latest_invoice.period_end) {
      currentPeriodEnd = latestSubscription.latest_invoice.period_end;
    }

    const subscriptionPeriodEnd = currentPeriodEnd
      ? new Date(currentPeriodEnd * 1000).toISOString()
      : null;

    const userUpdateData =
      event.type === "customer.subscription.deleted"
        ? {
          membership: null,
          stripeCustomerId: null,
          stripeSubscriptionId: null,
          membershipStatus: null,
          subscriptionPeriodEnd: null,
        }
        : {
          membership: membershipTierId,
          stripeCustomerId:
            typeof subscription.customer === "string"
              ? subscription.customer
              : subscription.customer?.id,
          stripeSubscriptionId: subscription.id,
          membershipStatus: subscription.status === "active" ? "Active" : "Inactive",
          subscriptionPeriodEnd: subscriptionPeriodEnd,
          showcaseCredits: updatedCredits,
        };

    console.log(userUpdateData);

    await fetch(`${STRAPI_URL}/api/users/${user.id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${STRAPI_API_TOKEN}`,
      },
      body: JSON.stringify(userUpdateData),
    });
    if (event.type === "customer.subscription.deleted") {
      console.log(`Removed membership and cleared Stripe fields for user ${user.id}`);
    } else {
      console.log(`Updated membership and Stripe fields for user ${user.id} to tier ${membershipTierId}`);
    }
    return new NextResponse("OK", { status: 200 });
  }

  // --- CHECKOUT SESSION COMPLETED ---
  if (event.type === "checkout.session.completed") {
    const session = event.data.object as Stripe.Checkout.Session
    console.log("Processing checkout.session.completed for session:", session.id)

    // Get customer email from session
    let customerEmail = session.customer_details?.email
    if (!customerEmail && session.customer) {
      try {
        const customer = await stripe.customers.retrieve(session.customer as string)
        if (typeof customer !== "string" && "email" in customer && customer.email) {
          customerEmail = customer.email
        }
      } catch (err) {
        console.error("Failed to fetch customer from Stripe", err)
      }
    }

    if (!customerEmail) {
      console.error("No customer email found for checkout session", session.id)
      return new NextResponse("No customer email", { status: 200 })
    }

    // Look up user in Strapi by email
    const userRes = await fetch(`${STRAPI_URL}/api/users?filters[email][$eq]=${encodeURIComponent(customerEmail)}`, {
      headers: {
        Authorization: `Bearer ${STRAPI_API_TOKEN}`,
      },
    })
    const users = await userRes.json()
    const user = Array.isArray(users) ? users[0] : users?.data?.[0]
    if (!user || !user.id) {
      console.error("User not found in Strapi for email", customerEmail)
      return new NextResponse("User not found", { status: 200 })
    }

    // Handle subscription creation from checkout
    if (session.subscription) {
      console.log("Processing subscription from checkout session")
      
      // Fetch the subscription details
      const subscription = await stripe.subscriptions.retrieve(session.subscription as string, {
        expand: ['latest_invoice', 'customer'],
      })

      const currentCredits = user.showcaseCredits ?? 0
      let updatedCredits = currentCredits
      let membershipTierId: string | undefined = undefined

      // Find membership tier by price id
      const priceId = subscription.items.data[0]?.price?.id
      if (priceId) {
        const tierRes = await fetch(`${STRAPI_URL}/api/membership-tiers?filters[stripePriceId][$eq]=${encodeURIComponent(priceId)}`, {
          headers: {
            Authorization: `Bearer ${STRAPI_API_TOKEN}`,
          },
        })
        const tiers = await tierRes.json()
        const tier = tiers?.data?.[0]
        console.log("Found tier:", tier)
        if (tier && tier.id) {
          membershipTierId = TIER_NAME_DASHBOARD_ID_MAP[tier.tierName as keyof typeof TIER_NAME_DASHBOARD_ID_MAP]
          updatedCredits = currentCredits + (tier?.ticketCredits ?? 0)
        }
      }

      // Get subscription period end
      let currentPeriodEnd = (subscription as any).current_period_end
      if (!currentPeriodEnd && subscription.latest_invoice && typeof subscription.latest_invoice !== 'string' && subscription.latest_invoice.period_end) {
        currentPeriodEnd = subscription.latest_invoice.period_end
      }

      const subscriptionPeriodEnd = currentPeriodEnd
        ? new Date(currentPeriodEnd * 1000).toISOString()
        : null

      // Update user with subscription details
      const userUpdateData = {
        membership: membershipTierId,
        stripeCustomerId: typeof subscription.customer === "string" ? subscription.customer : subscription.customer?.id,
        stripeSubscriptionId: subscription.id,
        membershipStatus: subscription.status === "active" ? "Active" : "Inactive",
        subscriptionPeriodEnd: subscriptionPeriodEnd,
        showcaseCredits: updatedCredits,
      }

      console.log("Updating user with subscription data:", userUpdateData)

      await fetch(`${STRAPI_URL}/api/users/${user.id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${STRAPI_API_TOKEN}`,
        },
        body: JSON.stringify(userUpdateData),
      })

      console.log(`✅ Subscription activated for user ${user.id} to tier ${membershipTierId}`)
    }

    // Handle one-time payments from checkout
    if (session.payment_intent && !session.subscription) {
      console.log("Processing one-time payment from checkout session")
      
      const intent = await stripe.paymentIntents.retrieve(session.payment_intent as string)
      
      // Get product information from line items
      let productName = "unknown"
      let ticketCredits = 0
      const priceId = session.line_items?.data?.[0]?.price?.id
      if (priceId) {
        const tierRes = await fetch(`${STRAPI_URL}/api/membership-tiers?filters[stripePriceId][$eq]=${encodeURIComponent(priceId)}`, {
          headers: {
            Authorization: `Bearer ${STRAPI_API_TOKEN}`,
          },
        })
        const tiers = await tierRes.json()
        const tier = tiers?.data?.[0]
        if (tier && tier.id) {
          productName = tier.tierName
          ticketCredits = tier.ticketCredits ?? 0
        }
      }

      // Update user's showcaseCredits
      const currentCredits = user.showcaseCredits ?? 0
      const updatedCredits = currentCredits + ticketCredits
      await fetch(`${STRAPI_URL}/api/users/${user.id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${STRAPI_API_TOKEN}`,
        },
        body: JSON.stringify({ showcaseCredits: updatedCredits }),
      })

      // Create purchase entry in Strapi
      const purchaseData = {
        data: {
          stripeSessionId: session.id,
          stripePaymentIntentId: intent.id,
          productName: productName,
          amount: intent.amount_received,
          purchaseDate: new Date().toISOString(),
          buyerEmail: customerEmail,
          buyer: user.id,
        },
      }

      const purchaseRes = await fetch(`${STRAPI_URL}/api/purchases`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${STRAPI_API_TOKEN}`,
        },
        body: JSON.stringify(purchaseData),
      })

      if (!purchaseRes.ok) {
        const text = await purchaseRes.text()
        console.error("Failed to create purchase in Strapi:", text)
        return new NextResponse("Failed to save purchase", { status: 500 })
      }

      console.log("✅ One-time purchase saved in Strapi", intent.id)
    }

    return new NextResponse("OK", { status: 200 })
  }

  // --- ONE-TIME PAYMENT ---
  if (event.type === "payment_intent.succeeded") {
    const intent = event.data.object as Stripe.PaymentIntent
    let customerEmail = intent.receipt_email || (intent.metadata && intent.metadata.email);
    if (!customerEmail && intent.customer) {
      try {
        const customer = await stripe.customers.retrieve(intent.customer as string);
        if (typeof customer !== "string" && "email" in customer && customer.email) {
          customerEmail = customer.email;
        }
      } catch (err) {
        console.error("Failed to fetch customer from Stripe", err);
      }
    }
    if (!customerEmail) {
      console.error("No customer email found for payment intent", intent.id);
      return new NextResponse("No customer email", { status: 200 });
    }
    // Look up user in Strapi by email
    const userRes = await fetch(`${STRAPI_URL}/api/users?filters[email][$eq]=${encodeURIComponent(customerEmail)}`, {
      headers: {
        Authorization: `Bearer ${STRAPI_API_TOKEN}`,
      },
    })
    const users = await userRes.json()
    const user = Array.isArray(users) ? users[0] : users?.data?.[0]
    if (!user || !user.id) {
      console.error("User not found in Strapi for email", customerEmail)
      return new NextResponse("User not found", { status: 200 })
    }
    const sessions = await stripe.checkout.sessions.list({
      payment_intent: intent.id,
      limit: 1,
    });
    
    const stripeSessionId = sessions.data?.[0]?.id;
    const session = await stripe.checkout.sessions.retrieve(stripeSessionId, {
      expand: ['line_items.data.price'],
    });
    console.log(session);
    const priceId = session.line_items?.data?.[0]?.price?.id;

    let productName = "unknown"
    let ticketCredits = 0
    if (priceId) {
      const tierRes = await fetch(`${STRAPI_URL}/api/membership-tiers?filters[stripePriceId][$eq]=${encodeURIComponent(priceId)}`, {
        headers: {
          Authorization: `Bearer ${STRAPI_API_TOKEN}`,
        },
      })
      const tiers = await tierRes.json()
      const tier = tiers?.data?.[0]
      console.log(tier);
      if (tier && tier.id) {
        productName = tier.tierName
        ticketCredits = tier.ticketCredits ?? 0
      }
    }

    // Update user's showcaseCredits
    const currentCredits = user.showcaseCredits ?? 0
    const updatedCredits = currentCredits + ticketCredits
    await fetch(`${STRAPI_URL}/api/users/${user.id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${STRAPI_API_TOKEN}`,
      },
      body: JSON.stringify({ showcaseCredits: updatedCredits }),
    })

    // Create purchase entry in Strapi
    const purchaseData = {
      data: {
        stripeSessionId: stripeSessionId,
        stripePaymentIntentId: intent.id,
        productName: productName,
        amount: intent.amount_received,
        purchaseDate: new Date().toISOString(),
        buyerEmail: customerEmail,
        buyer: user.id,
      },
    }
    const purchaseRes = await fetch(`${STRAPI_URL}/api/purchases`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${STRAPI_API_TOKEN}`,
      },
      body: JSON.stringify(purchaseData),
    })
    if (!purchaseRes.ok) {
      const text = await purchaseRes.text()
      console.error("Failed to create purchase in Strapi:", text)
      return new NextResponse("Failed to save purchase", { status: 500 })
    }
    console.log("✅ Purchase saved in Strapi", intent.id)
    return new NextResponse("OK", { status: 200 })
  }

  return new NextResponse("OK", { status: 200 })
}
