// Website and app constants
export const WEBSITE_SOURCE = "statabase.org"
export const APP_NAME = "Statabase"
export const APP_DESCRIPTION = "Baseball recruiting and showcase platform"
export const CONTACT_PHONE = "512-680-5645"

// Environment-based URLs
export const getWebsiteUrl = () => {
  if (typeof window !== "undefined") {
    return window.location.origin
  }

  // Server-side URL determination
  if (process.env.VERCEL_URL) {
    return `https://${process.env.VERCEL_URL}`
  }

  if (process.env.NODE_ENV === "production") {
    return "https://statabase.org"
  }

  return "http://localhost:3000"
}

// Actual membership tiers from the pricing page
export const MEMBERSHIP_TIERS = {
  SINGLE_SHOWCASE: "Single Showcase Ticket",
  VERIFIED_PROFILE: "Verified Profile Pack",
  STARTER_MEMBERSHIP: "Starter Membership - Annual Payment",
  ALLSTAR_MEMBERSHIP: "All-Star Membership - Annual Payment",
} as const

export type MembershipTier = (typeof MEMBERSHIP_TIERS)[keyof typeof MEMBERSHIP_TIERS]

// Primary sport focus
export const SPORTS = {
  BASEBALL: "baseball",
} as const

// Baseball positions used in the search filters
export const BASEBALL_POSITIONS = [
  "pitcher",
  "catcher",
  "first-base",
  "second-base",
  "shortstop",
  "third-base",
  "outfield",
] as const

// US States for athlete location filtering
export const US_STATES = [
  "Alabama",
  "Alaska",
  "Arizona",
  "Arkansas",
  "California",
  "Colorado",
  "Connecticut",
  "Delaware",
  "Florida",
  "Georgia",
  "Hawaii",
  "Idaho",
  "Illinois",
  "Indiana",
  "Iowa",
  "Kansas",
  "Kentucky",
  "Louisiana",
  "Maine",
  "Maryland",
  "Massachusetts",
  "Michigan",
  "Minnesota",
  "Mississippi",
  "Missouri",
  "Montana",
  "Nebraska",
  "Nevada",
  "New Hampshire",
  "New Jersey",
  "New Mexico",
  "New York",
  "North Carolina",
  "North Dakota",
  "Ohio",
  "Oklahoma",
  "Oregon",
  "Pennsylvania",
  "Rhode Island",
  "South Carolina",
  "South Dakota",
  "Tennessee",
  "Texas",
  "Utah",
  "Vermont",
  "Virginia",
  "Washington",
  "West Virginia",
  "Wisconsin",
  "Wyoming",
] as const

// Default images
export const DEFAULT_PROFILE_PHOTO = "https://statabase.b-cdn.net/baseball-demophoto.svg"
export const DEFAULT_HERO_IMAGE = "/placeholder.svg?height=400&width=800"

// Pagination defaults
export const DEFAULT_PAGE_SIZE = 20
export const MAX_PAGE_SIZE = 100

// File upload limits
export const MAX_VIDEO_SIZE_MB = 100
export const MAX_IMAGE_SIZE_MB = 10
export const ALLOWED_VIDEO_TYPES = ["video/mp4", "video/quicktime", "video/x-msvideo"]
export const ALLOWED_IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp"]

// API endpoints
export const API_ENDPOINTS = {
  ATHLETES: "/api/athletes",
  SHOWCASES: "/api/showcases",
  MEMBERSHIP_TIERS: "/api/membership-tiers",
  CHECKOUT: "/api/create-checkout-session",
  STRIPE_WEBHOOK: "/api/stripe-webhook",
} as const

// Strapi configuration
export const STRAPI_CONFIG = {
  URL: process.env.NEXT_PUBLIC_STRAPI_URL || "http://localhost:1337",
  API_TOKEN: process.env.STRAPI_API_TOKEN,
} as const

// Stripe configuration
export const STRIPE_CONFIG = {
  PUBLISHABLE_KEY: process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY,
  SECRET_KEY: process.env.STRIPE_SECRET_KEY,
  WEBHOOK_SECRET: process.env.STRIPE_WEBHOOK_SECRET,
} as const

// User roles
export const USER_ROLES = {
  ATHLETE: "athlete",
  RECRUITER: "recruiter",
  USER: "user",
} as const

export type UserRole = (typeof USER_ROLES)[keyof typeof USER_ROLES]

// Payment statuses
export const PAYMENT_STATUSES = {
  PENDING: "pending",
  PAID: "paid",
  LINKED: "linked",
} as const

export type PaymentStatus = (typeof PAYMENT_STATUSES)[keyof typeof PAYMENT_STATUSES]

// Date formatting helper
export function formatDate(dateString: string): string {
  const date = new Date(dateString)
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  })
}
