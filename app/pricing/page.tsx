"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Ticket,
  Phone,
  Users,
  Video,
  ShieldCheck,
  Shirt,
  ChevronDown,
  Check,
  X,
  MousePointerClick,
  MessagesSquare,
  BarChart2,
} from "lucide-react"
import { PageHeader } from "@/components/page-header"
import { useAuth } from "@/components/auth-provider"
//import { loadStripe } from "@stripe/stripe-js"

// Pre-load Stripe to avoid delay
//const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!)

const pricingTiers = [
  {
    name: "Single Showcase",
    price: "$75",
    period: "One-time Payment",
    description: "Perfect for trying out your first showcase event",
    features: [
      { icon: <Ticket className="h-4 w-4" />, text: "1 Showcase Ticket + Pro Workout" },
      { icon: <Users className="h-4 w-4" />, text: "Bio Page on Statabase" },
      { icon: <Phone className="h-4 w-4" />, text: "30min Recruiting Consult" },
    ],
    cta: "Get Started",
    url: "https://buy.stripe.com/aFabJ21sM8EP4kx9ou1Nu03",
    popular: false,
    paymentPlan: false,
  },
  {
    name: "Verified Profile Pack",
    price: "$150",
    period: "Annual Payment",
    description: "Get verified and showcase your skills",
    features: [
      { icon: <Ticket className="h-4 w-4" />, text: "2 Showcase Tickets + Pro Workouts" },
      { icon: <Phone className="h-4 w-4" />, text: "30min Recruiting Consult" },
      { icon: <ShieldCheck className="h-4 w-4" />, text: "Verified Stats on Profile" },
      { icon: <Video className="h-4 w-4" />, text: "Upload Videos to Profile" },
      { icon: <MousePointerClick className="h-4 w-4" />, text: "Social Media Links on Profile" },
    ],
    cta: "Get Started",
    url: "https://buy.stripe.com/4gM9AUfjC2gr4kx8kq1Nu02",
    popular: false,
    paymentPlan: false,
  },
  {
    name: "Starter Membership",
    price: "$395",
    period: "Annual Payment",
    description: "Complete package with ongoing support",
    features: [
      { icon: <Ticket className="h-4 w-4" />, text: "2 Showcase Tickets + Pro Workouts" },
      { icon: <Phone className="h-4 w-4" />, text: "2 Recruiting Video Calls" },
      { icon: <MessagesSquare className="h-4 w-4" />, text: "Email Recruitment Support" },
      { icon: <BarChart2 className="h-4 w-4" />, text: "Scouting Report" },
      { icon: <ShieldCheck className="h-4 w-4" />, text: "Verified Stats on Profile" },
      { icon: <Video className="h-4 w-4" />, text: "Upload Videos to Profile" },
      { icon: <MousePointerClick className="h-4 w-4" />, text: "Social Media Links on Profile" },
      { icon: <Shirt className="h-4 w-4" />, text: "Apparel Pack (Shirt, Shorts)" },
    ],
    cta: "Get Started",
    url: "https://buy.stripe.com/14AcN67Ra8EP04h0RY1Nu01",
    popular: true,
    paymentPlan: true,
  },
  {
    name: "All-Star Membership",
    price: "$695",
    period: "Annual Payment",
    description: "Premium service with maximum exposure",
    features: [
      { icon: <Ticket className="h-4 w-4" />, text: "2 Showcase Tickets + Pro Workouts" },
      { icon: <Phone className="h-4 w-4" />, text: "3 Recruiting Video Calls + Academic Consult" },
      { icon: <MessagesSquare className="h-4 w-4" />, text: "Email + Phone Recruitment Support" },
      { icon: <BarChart2 className="h-4 w-4" />, text: "Scouting Report" },
      { icon: <ShieldCheck className="h-4 w-4" />, text: "Verified Stats on Profile" },
      { icon: <Video className="h-4 w-4" />, text: "Upload Videos to Profile" },
      { icon: <MousePointerClick className="h-4 w-4" />, text: "Social Media + Gamechanger Links on Profile" },
      { icon: <Shirt className="h-4 w-4" />, text: "Premium Apparel Pack" },
    ],
    cta: "Get Started",
    url: "https://buy.stripe.com/eVq6oI8Ve5sDg3f1W21Nu00",
    popular: false,
    paymentPlan: true,
  },
]

// Comparison data
const comparisonFeatures = [
  {
    category: "Showcase Events",
    features: [
      { name: "Showcase Event Tickets + Pro Workouts", single: "1", verified: "2", starter: "2", allstar: "2" },
    ],
  },
  {
    category: "Profile & Videos",
    features: [
      { name: "Bio Page", single: true, verified: true, starter: true, allstar: true },
      { name: "Verified Profile", single: false, verified: true, starter: true, allstar: true },
      { name: "Highlight Videos", single: false, verified: true, starter: true, allstar: true },
      { name: "Social Media Integration", single: false, verified: true, starter: true, allstar: true },
      { name: "Gamechanger Integration", single: false, verified: false, starter: false, allstar: true },
    ],
  },
  {
    category: "Recruiting Support",
    features: [
      {
        name: "Recruiting Consultation",
        single: "30min",
        verified: "30min",
        starter: "2 Video Calls",
        allstar: "3 Video Calls",
      },
      { name: "Scouting Report", single: false, verified: false, starter: true, allstar: true },
      { name: "Academic Consultation", single: false, verified: false, starter: false, allstar: true },
      { name: "Email Recruitment Support", single: false, verified: false, starter: true, allstar: true },
      { name: "Email + Phone Recruitment Support", single: false, verified: false, starter: false, allstar: true },
    ],
  },
  {
    category: "Additional Benefits",
    features: [
      { name: "Apparel Pack", single: false, verified: false, starter: "Basic", allstar: "Premium" },
      { name: "Statabase Platform Access", single: true, verified: true, starter: true, allstar: true },
      { name: "Payment Plan Available", single: false, verified: false, starter: true, allstar: true },
    ],
  },
]

export default function PricingPage() {
  const [isComparisonOpen, setIsComparisonOpen] = useState(false)
  const { user, isAuthenticated, isAthlete } = useAuth()
  //const [membershipTiers, setMembershipTiers] = useState<any[]>([])
  const [error, setError] = useState<string | null>(null)

  /*useEffect(() => {
    async function fetchMembershipTiers() {
      try {
        console.log("Fetching membership tiers...")
        const response = await fetch("/api/membership-tiers")
        if (!response.ok) {
          throw new Error(`Failed to fetch: ${response.status}`)
        }
        const data = await response.json()
        console.log("Membership tiers fetched:", data.data)
        setMembershipTiers(data.data || [])
      } catch (error) {
        console.error("Failed to fetch membership tiers:", error)
        setError("Failed to load membership tiers. Please refresh the page.")
      }
    }
    fetchMembershipTiers()
  }, [])

  // Map pricing tiers to membership tiers
  const tierMapping = {
    "Single Showcase": "Single Showcase Ticket",
    "Verified Profile Pack": "Verified Profile Pack",
    "Starter Membership": "Starter Membership - Annual Payment",
    "All-Star Membership": "All-Star Membership - Annual Payment",
  }

const handleGetStarted = async (tierName: string) => {
  console.log("=== Get Started clicked ===")
  console.log("Tier name:", tierName)
  console.log("User authenticated:", isAuthenticated)
  console.log("Is athlete:", isAthlete)
  console.log("User object:", user)
  console.log("Membership tiers loaded:", membershipTiers.length)

  if (!isAuthenticated || !isAthlete) {
    console.log("Redirecting to signup - not authenticated or not athlete")
    window.location.href = "/signup?type=athlete"
    return
  }

  if (membershipTiers.length === 0) {
    console.error("No membership tiers loaded yet")
    setError("Membership tiers are still loading. Please wait a moment and try again.")
    return
  }

  const mappedTierName = tierMapping[tierName as keyof typeof tierMapping]
  console.log("Mapped tier name:", mappedTierName)
  console.log(
    "Available membership tiers:",
    membershipTiers.map((t) => t.tierName),
  )

  const membershipTier = membershipTiers.find((tier) => tier.tierName === mappedTierName)
  console.log("Found membership tier:", membershipTier)

  if (!membershipTier) {
    console.error("Membership tier not found:", mappedTierName)
    console.error(
      "Available tiers:",
      membershipTiers.map((t) => t.tierName),
    )
    setError(
      `Membership tier "${tierName}" not found. Available tiers: ${membershipTiers.map((t) => t.tierName).join(", ")}`,
    )
    return
  }

  const userDocumentId = user?.documentId || user?.id
  console.log("User document ID:", userDocumentId)

  if (!userDocumentId) {
    setError("User ID not found. Please try logging out and back in.")
    return
  }

  setLoadingCheckout(tierName)
  setError(null)

  try {
    console.log("=== Starting checkout process ===")
    console.log("Tier:", tierName)
    console.log("Membership tier document ID:", membershipTier.documentId)
    console.log("User document ID:", userDocumentId)

    // Create checkout session
    const response = await fetch("/api/create-checkout-session", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        membershipTierDocumentId: membershipTier.documentId,
        userDocumentId: userDocumentId,
      }),
    })

    console.log("Checkout API response status:", response.status)

    // Check if response is ok
    if (!response.ok) {
      let errorData
      try {
        errorData = await response.json()
      } catch {
        errorData = { error: `HTTP ${response.status}` }
      }
      console.error("Checkout session creation failed:", errorData)
      throw new Error(errorData.details || errorData.error || "Failed to create checkout session")
    }

    // Parse response
    let data
    try {
      data = await response.json()
      console.log("Checkout session data:", data)
    } catch (parseError) {
      console.error("Failed to parse checkout response:", parseError)
      throw new Error("Invalid response from server")
    }

    if (!data.sessionId) {
      console.error("No session ID in response:", data)
      throw new Error("No session ID returned from server")
    }

    console.log("=== Loading Stripe ===")
    // Get Stripe instance
    const stripe = await stripePromise
    if (!stripe) {
      console.error("Stripe failed to load")
      throw new Error("Failed to load Stripe")
    }
    console.log("Stripe loaded successfully")

    console.log("=== Redirecting to Stripe ===")
    console.log("Session ID:", data.sessionId)

    // Add a small delay to ensure everything is ready
    await new Promise((resolve) => setTimeout(resolve, 100))

    // Redirect to Stripe
    const result = await stripe.redirectToCheckout({
      sessionId: data.sessionId,
    })

    console.log("Stripe redirect result:", result)

    if (result.error) {
      console.error("Stripe redirect error:", result.error)
      throw new Error(result.error.message || "Failed to redirect to Stripe")
    }

    // If we get here, something went wrong because redirect should have happened
    console.error("Stripe redirect completed but we're still here - this shouldn't happen")
  } catch (error) {
    console.error("=== Checkout error ===", error)
    const errorMessage = error instanceof Error ? error.message : "Unknown error occurred"
    setError(`Failed to start checkout: ${errorMessage}`)
  } finally {
    setLoadingCheckout(null)
  }
}
*/

  return (
    <div className="min-h-screen bg-background">
      {/* Error Display */}
      {/* {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded mb-4 mx-4">
          <p className="font-medium">Error:</p>
          <p>{error}</p>
          <button onClick={() => setError(null)} className="mt-2 text-sm underline hover:no-underline">
            Dismiss
          </button>
        </div>
      )} */}

      {/* Debug Info */}
      {/* {process.env.NODE_ENV === "development" && (
        <div className="bg-blue-50 border border-blue-200 text-blue-700 px-4 py-3 rounded mb-4 mx-4">
          <p className="font-medium">Debug Info:</p>
          <p>Authenticated: {isAuthenticated ? "Yes" : "No"}</p>
          <p>Is Athlete: {isAthlete ? "Yes" : "No"}</p>
          <p>Membership Tiers Loaded: {membershipTiers.length}</p>
          <p>User ID: {user?.documentId || user?.id || "None"}</p>
        </div>
      )} */}

      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        {/* Background with subtle pattern */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#002A5C] to-black"></div>

        <div className="relative z-10 container text-center">
          <PageHeader className="mb-6">
            Choose Your Path to
            <br />
            College Recruitment
          </PageHeader>

          <p className="text-white/90 text-lg mb-6 max-w-2xl mx-auto">
            From attending a single showcase to comprehensive recruiting packages, we have options that fit your goals
            and budget.
          </p>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="py-20 bg-background">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {pricingTiers.map((tier, index) => (
              <Card
                key={tier.name}
                className={`relative h-full flex flex-col border-0 shadow-lg ${tier.popular ? "ring-2 ring-[#0A50D3] scale-105" : ""}`}
              >
                {tier.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <Badge className="bg-[#EA2B1F] text-white px-4 py-1">Most Popular</Badge>
                  </div>
                )}

                <CardHeader className="text-center pb-4">
                  <CardTitle className="text-2xl font-owners font-normal">{tier.name}</CardTitle>
                  <div className="mt-4">
                    <span className="text-4xl font-bold">{tier.price}</span>
                  </div>
                  <CardDescription className="text-sm text-muted-foreground">{tier.period}</CardDescription>
                  <p className="text-sm mt-2">{tier.description}</p>
                </CardHeader>

                <CardContent className="flex-grow">
                  <div className="space-y-3">
                    {tier.features.map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-start gap-3">
                        <div className="text-white mt-0.5">{feature.icon}</div>
                        <span className="text-sm leading-relaxed">{feature.text}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>

                <CardFooter className="pt-4 flex flex-col space-y-3">
                  <Link href={tier.url}>
                    <Button className="w-full" variant={tier.popular ? "accent" : "default"}>
                      {tier.cta}
                    </Button>
                  </Link>

                  {tier.paymentPlan && (
                    <div className="w-full p-2 bg-muted/50 rounded-lg">
                      <p className="text-xs font-medium mb-1 text-center">Need a payment plan?</p>
                      <div className="flex items-center justify-center gap-1 text-xs">
                        <Phone className="h-3 w-3" />
                        <span>Call us at: 512-680-5645</span>
                      </div>
                    </div>
                  )}
                </CardFooter>
              </Card>
            ))}
          </div>

          {/* Platform Access Note */}
          <div className="text-center mt-8">
            <p className="text-muted-foreground text-sm">*Statabase Platform access included with all packages</p>
          </div>

          {/* Plan Comparison Chart */}
          <div className="mt-8 flex justify-center">
            <Button
              variant="outline"
              className="flex items-center gap-2 bg-transparent"
              onClick={() => setIsComparisonOpen(!isComparisonOpen)}
            >
              <span>Compare All Plans</span>
              <ChevronDown className={`h-4 w-4 transition-transform ${isComparisonOpen ? "rotate-180" : ""}`} />
            </Button>
          </div>

          {isComparisonOpen && (
            <div className="mt-6 animate-in slide-in-from-top-2 duration-300">
              <div className="overflow-x-auto">
                <div className="min-w-[800px] bg-card rounded-lg border">
                  {/* Header */}
                  <div className="grid grid-cols-5 gap-4 p-4 border-b bg-muted/30">
                    <div className="font-semibold">Features</div>
                    <div className="text-center font-semibold">Single Showcase</div>
                    <div className="text-center font-semibold">Verified Profile Pack</div>
                    <div className="text-center font-semibold">Starter Membership</div>
                    <div className="text-center font-semibold">All-Star Membership</div>
                  </div>

                  {/* Comparison Rows */}
                  {comparisonFeatures.map((category, categoryIndex) => (
                    <div key={category.category}>
                      {/* Category Header */}
                      <div className="p-4 bg-muted/20 border-b">
                        <h4 className="font-semibold text-sm uppercase tracking-wider">{category.category}</h4>
                      </div>

                      {/* Features in Category */}
                      {category.features.map((feature, featureIndex) => (
                        <div
                          key={feature.name}
                          className="grid grid-cols-5 gap-4 p-4 border-b last:border-b-0 hover:bg-muted/10"
                        >
                          <div className="text-sm">{feature.name}</div>
                          <div className="text-center text-sm">
                            {typeof feature.single === "boolean" ? (
                              feature.single ? (
                                <Check className="h-4 w-4 text-green-600 mx-auto" />
                              ) : (
                                <X className="h-4 w-4 text-red-500 mx-auto" />
                              )
                            ) : (
                              feature.single
                            )}
                          </div>
                          <div className="text-center text-sm">
                            {typeof feature.verified === "boolean" ? (
                              feature.verified ? (
                                <Check className="h-4 w-4 text-green-600 mx-auto" />
                              ) : (
                                <X className="h-4 w-4 text-red-500 mx-auto" />
                              )
                            ) : (
                              feature.verified
                            )}
                          </div>
                          <div className="text-center text-sm">
                            {typeof feature.starter === "boolean" ? (
                              feature.starter ? (
                                <Check className="h-4 w-4 text-green-600 mx-auto" />
                              ) : (
                                <X className="h-4 w-4 text-red-500 mx-auto" />
                              )
                            ) : (
                              feature.starter
                            )}
                          </div>
                          <div className="text-center text-sm">
                            {typeof feature.allstar === "boolean" ? (
                              feature.allstar ? (
                                <Check className="h-4 w-4 text-green-600 mx-auto" />
                              ) : (
                                <X className="h-4 w-4 text-red-500 mx-auto" />
                              )
                            ) : (
                              feature.allstar
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Feature Details Section */}
      <section className="py-20 bg-muted/30">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-owners font-normal mb-4">What's Included</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Detailed breakdown of features and services in each package.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="space-y-4">
              <div className="flex items-center gap-2 mb-3">
                <Ticket className="h-5 w-5 text-[#EA2B1F]" />
                <h3 className="text-lg font-semibold">Showcase Events</h3>
              </div>
              <p className="text-muted-foreground text-sm">
                Professional-style workouts with college coaches, verified stat recording, and exposure to recruiting
                networks at our showcase events.
              </p>
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-2 mb-3">
                <ShieldCheck className="h-5 w-5 text-[#EA2B1F]" />
                <h3 className="text-lg font-semibold">Verified Profiles</h3>
              </div>
              <p className="text-muted-foreground text-sm">
                College coach verified profiles with highlight videos, social media links, and comprehensive bio that
                showcase your abilities.
              </p>
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-2 mb-3">
                <Phone className="h-5 w-5 text-[#EA2B1F]" />
                <h3 className="text-lg font-semibold">Recruiting Support</h3>
              </div>
              <p className="text-muted-foreground text-sm">
                Personal recruiting consultations, scouting reports, gameplan video calls, and ongoing support from our
                experienced recruiting coaches.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-background">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-owners font-normal mb-4">Frequently Asked Questions</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Get answers to common questions about our packages and services.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">What's included in the showcase events?</h3>
              <p className="text-muted-foreground">
                Each showcase event includes professional-style workouts with college coaches, verified stat recording,
                and exposure to recruiting networks.
              </p>
            </div>

            <div className="space-y-4">
              <h3 className="text-lg font-semibold">How do verified profiles work?</h3>
              <p className="text-muted-foreground">
                Your stats are recorded and verified by college coaches at our showcase events, giving your Statabase
                verified stats credibility and weight with recruiters.
              </p>
            </div>

            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Can I upgrade my package later?</h3>
              <p className="text-muted-foreground">
                Yes! You can upgrade to a higher tier at any time. Contact us and we'll credit any remaining amount from
                your previous purchase toward the new package.
              </p>
            </div>

            <div className="space-y-4">
              <h3 className="text-lg font-semibold">What if I can't attend a showcase?</h3>
              <p className="text-muted-foreground">
                Showcase tickets can be transferred to future events. Contact our support team to reschedule your
                attendance.
              </p>
            </div>

            <div className="space-y-4">
              <h3 className="text-lg font-semibold">How does the payment plan work?</h3>
              <p className="text-muted-foreground">
                For annual memberships, we offer flexible payment plans. Call us at 512-680-5645 to discuss options that
                work for your family.
              </p>
            </div>

            <div className="space-y-4">
              <h3 className="text-lg font-semibold">What's included in recruiting assistance?</h3>
              <p className="text-muted-foreground">
                Our recruiting coaches provide personalized guidance, help create target school lists, and offer ongoing
                support throughout the recruitment process.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-b from-[#002A5C] to-black">
        <div className="container text-center">
          <h2 className="text-4xl md:text-5xl font-owners font-normal text-white mb-6">
            Not ready to attend a showcase?
          </h2>
          <p className="text-white/90 text-lg mb-8 max-w-2xl mx-auto">
            You can sign up to Statabase for free at any time.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/signup?type=athlete">
              <Button size="lg" className="bg-white text-black hover:bg-gray-100">
                Signup for free
              </Button>
            </Link>
            <Link href="/showcase">
              <Button
                variant="outline"
                size="lg"
                className="border-white text-white hover:bg-white hover:text-black bg-transparent"
              >
                View Upcoming Showcases
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
