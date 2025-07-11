// lib/strapi/media.ts

import { STRAPI_URL } from "../constants/client"

export function getStrapiMediaUrl(path?: string | null): string | null {
  if (!path) return null
  if (path.startsWith("http")) return path
  return `${STRAPI_URL}${path}`
}

export function getAthleteProfilePhotoUrl(photoField: any): string | null {
  if (!photoField) return null

  // Strapi V5 structure (direct url property)
  if (photoField?.url) {
    return getStrapiMediaUrl(photoField.url)
  }

  // Fallback for V4 structure (in case of mixed versions)
  if (photoField?.data?.attributes?.url) {
    return getStrapiMediaUrl(photoField.data.attributes.url)
  }

  return null
}
