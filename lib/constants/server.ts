// Server-only constants - NEVER exposed to client
export const STRAPI_API_TOKEN = process.env.STRAPI_API_TOKEN

export const STRAPI_URL = process.env.NEXT_PUBLIC_STRAPI_URL || "http://localhost:1337"

export const WEBSITE_SOURCE_URLS = {
  PRODUCTION: "https://statabase.org",
  DEVELOPMENT: "https://v0-statabase-website.vercel.app",
}

// Server-side can safely access NODE_ENV
export const WEBSITE_SOURCE =
  process.env.NODE_ENV === "production" ? WEBSITE_SOURCE_URLS.PRODUCTION : WEBSITE_SOURCE_URLS.DEVELOPMENT
