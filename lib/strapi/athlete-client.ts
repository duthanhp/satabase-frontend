// lib/strapi/athlete-client.ts - Public functions and utilities (client-safe)
import { STRAPI_URL } from "@/lib/constants/client"
import type { AthleteProfile } from "../../types/strapi/athlete"

// Public read functions (no authentication required)
export async function getAthletes(
  page = 1,
  pageSize = 25,
): Promise<{
  data: AthleteProfile[]
  pagination: { page: number; pageSize: number; pageCount: number; total: number }
}> {
  try {
    const response = await fetch(
      `${STRAPI_URL}/api/baseball-athletes?populate=*&pagination[page]=${page}&pagination[pageSize]=${pageSize}`,
      {
        headers: {
          "Content-Type": "application/json",
        },
        cache: "no-store",
      },
    )

    if (!response.ok) {
      console.error("Failed to fetch athletes:", response.status, response.statusText)
      return { data: [], pagination: { page: 1, pageSize: 25, pageCount: 0, total: 0 } }
    }

    const data = await response.json()
    return {
      data: data.data || [],
      pagination: {
        page: data.meta?.pagination?.page || 1,
        pageSize: data.meta?.pagination?.pageSize || 25,
        pageCount: data.meta?.pagination?.pageCount || 0,
        total: data.meta?.pagination?.total || 0,
      },
    }
  } catch (error) {
    console.error("Error fetching athletes:", error)
    return { data: [], pagination: { page: 1, pageSize: 25, pageCount: 0, total: 0 } }
  }
}

export async function getAthleteBySlug(slug: string): Promise<AthleteProfile | null> {
  try {
    const response = await fetch(
      `${STRAPI_URL}/api/baseball-athletes?filters[url_alias][url_path][$eq]=${slug}&populate=url_alias`,
      {
        headers: {
          "Content-Type": "application/json",
        },
        cache: "no-store",
      },
    )

    if (!response.ok) {
      console.error("Failed to fetch athlete by slug:", response.status, response.statusText)
      return null
    }

    const data = await response.json()
    const athlete = data.data?.[0]
    if (!athlete) return null

    // Transform the data to use documentId consistently
    return {
      ...athlete.attributes,
      documentId: athlete.id,
    }
  } catch (error) {
    console.error("Error fetching athlete by slug:", error)
    return null
  }
}

export async function getAthleteByDocumentId(documentId: string): Promise<AthleteProfile | null> {
  try {
    const response = await fetch(`${STRAPI_URL}/api/baseball-athletes/${documentId}?populate=*`, {
      headers: {
        "Content-Type": "application/json",
      },
      cache: "no-store",
    })

    if (!response.ok) {
      console.error("Failed to fetch athlete by document ID:", response.status, response.statusText)
      return null
    }

    const data = await response.json()
    return data.data || null
  } catch (error) {
    console.error("Error fetching athlete by document ID:", error)
    return null
  }
}

export async function getAthleteByWebToolsSlug(slug: string): Promise<AthleteProfile | null> {
  try {
    const response = await fetch(
      `${STRAPI_URL}/api/baseball-athletes?filters[url_alias][url_path][$eq]=/${slug}&populate=*`,
      {
        headers: {
          "Content-Type": "application/json",
        },
        cache: "no-store",
      },
    )

    if (!response.ok) {
      console.error("Failed to fetch athlete by WebTools slug:", response.status, response.statusText)
      return null
    }

    const data = await response.json()
    return data.data?.[0] || null
  } catch (error) {
    console.error("Error fetching athlete by WebTools slug:", error)
    return null
  }
}

export async function getAthleteByUserDocumentId(userDocumentId: string): Promise<AthleteProfile | null> {
  try {
    const response = await fetch(
      `${STRAPI_URL}/api/baseball-athletes?filters[baseballAthleteUser][documentId][$eq]=${userDocumentId}&populate=*`,
      {
        headers: {
          "Content-Type": "application/json",
        },
        cache: "no-store",
      },
    )

    if (!response.ok) {
      console.error("Failed to fetch athlete by user document ID:", response.status, response.statusText)
      return null
    }

    const data = await response.json()
    if (data.data && data.data.length > 0) {
      const athlete = data.data[0]

      // Transform the data structure to match what the dashboard expects
      return {
        id: athlete.id,
        documentId: athlete.documentId,
        firstName: athlete.firstName,
        lastName: athlete.lastName,
        athletePhone: athlete.athletePhone,
        birthday: athlete.birthday,
        weight: athlete.weight,
        bats: athlete.bats,
        throws: athlete.throws,
        gpa: athlete.gpa,
        act: athlete.act,
        sat: athlete.sat,
        highSchool: athlete.highSchool,
        college: athlete.college,
        collegeDate: athlete.collegeDate,
        collegeType: athlete.collegeType,
        state: athlete.state,
        positions: athlete.positions,
        verified: athlete.verified,
        createdAt: athlete.createdAt,
        updatedAt: athlete.updatedAt,
        publishedAt: athlete.publishedAt,
        instagramUrl: athlete.instagramUrl,
        gamechangerUrl: athlete.gamechangerUrl,
        facebookUrl: athlete.facebookUrl,
        YoutubeUrl: athlete.YoutubeUrl,
        contactEmail: athlete.contactEmail,
        biography: athlete.biography,
        gradYear: athlete.gradYear,
        city: athlete.city,
        playerHeight: athlete.playerHeight,
        hitting: athlete.hitting || [],
        fielding: athlete.fielding || [],
        pitching: athlete.pitching || [],
        video: athlete.video || [],
      }
    }

    return null
  } catch (error) {
    console.error("Error fetching athlete by user document ID:", error)
    return null
  }
}

// Utility functions
export function getAthleteProfilePhotoUrl(profilePhoto: any): string | null {
  if (profilePhoto?.url) {
    return profilePhoto.url.startsWith("http") ? profilePhoto.url : `${STRAPI_URL}${profilePhoto.url}`
  }
  return null // Return null so fallback works in baseball page
}

export function getAthleteVideoUrl(video: any): string | null {
  if (video?.url) {
    return video.url.startsWith("http") ? video.url : `${STRAPI_URL}${video.url}`
  }
  return null
}
