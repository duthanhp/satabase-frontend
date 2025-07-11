// Client-safe constants - can be used in browser
export const STRAPI_URL = process.env.NEXT_PUBLIC_STRAPI_URL || "http://localhost:1337"

export const WEBSITE_SOURCE_URLS = {
  PRODUCTION: "https://statabase.org",
  DEVELOPMENT: "https://v0-statabase-website.vercel.app",
}

// Default to production for client safety
export const WEBSITE_SOURCE = WEBSITE_SOURCE_URLS.PRODUCTION
