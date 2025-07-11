// lib/strapi/athlete-server.ts - Server-only functions (require authentication token)
import { STRAPI_URL } from "../constants/server"
import type { AthleteProfile, AthleteStats, AthleteVideo } from "../../types/strapi/athlete"

export async function createAthleteProfile(
  profileData: Partial<AthleteProfile>,
  token: string,
): Promise<AthleteProfile | null> {
  try {
    const response = await fetch(`${STRAPI_URL}/api/athletes`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        data: profileData,
      }),
    })

    if (!response.ok) {
      const errorText = await response.text()
      console.error("Failed to create athlete profile:", response.status, response.statusText, errorText)
      return null
    }

    const data = await response.json()
    return data.data || null
  } catch (error) {
    console.error("Error creating athlete profile:", error)
    return null
  }
}

export async function createAthleteProfileWithToken(
  token: string,
  userDocumentId: string,
  profileData: Partial<AthleteProfile>,
): Promise<{ data: AthleteProfile } | null> {
  try {
    const response = await fetch(`${STRAPI_URL}/api/baseball-athletes`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        data: {
          ...profileData,
          baseballAthleteUser: userDocumentId,
        },
      }),
    })

    if (!response.ok) {
      const errorText = await response.text()
      console.error("Failed to create athlete profile:", response.status, response.statusText, errorText)
      return null
    }

    const data = await response.json()
    return { data: data.data || null }
  } catch (error) {
    console.error("Error creating athlete profile:", error)
    return null
  }
}

export async function getAthleteProfile(token: string): Promise<AthleteProfile | null> {
  try {
    const response = await fetch(`${STRAPI_URL}/api/athletes/me`, {
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      cache: "no-store",
    })

    if (!response.ok) {
      console.error("Failed to fetch athlete profile:", response.status, response.statusText)
      return null
    }

    const data = await response.json()
    return data.data || null
  } catch (error) {
    console.error("Error fetching athlete profile:", error)
    return null
  }
}

export async function updateAthleteProfile(
  documentId: string,
  profileData: Partial<AthleteProfile>,
  token: string,
): Promise<AthleteProfile | null> {
  try {
    const response = await fetch(`${STRAPI_URL}/api/athletes/${documentId}`, {
      method: "PUT",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        data: profileData,
      }),
    })

    if (!response.ok) {
      const errorText = await response.text()
      console.error("Failed to update athlete profile:", response.status, response.statusText, errorText)
      return null
    }

    const data = await response.json()
    return data.data || null
  } catch (error) {
    console.error("Error updating athlete profile:", error)
    return null
  }
}

export async function updateAthleteHittingStats(
  documentId: string,
  stats: AthleteStats["hitting"],
  token: string,
): Promise<boolean> {
  try {
    const response = await fetch(`${STRAPI_URL}/api/athletes/${documentId}`, {
      method: "PUT",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        data: {
          hittingStats: stats,
        },
      }),
    })

    if (!response.ok) {
      const errorText = await response.text()
      console.error("Failed to update hitting stats:", response.status, response.statusText, errorText)
      return false
    }

    return true
  } catch (error) {
    console.error("Error updating hitting stats:", error)
    return false
  }
}

export async function updateAthleteFieldingStats(
  documentId: string,
  stats: AthleteStats["fielding"],
  token: string,
): Promise<boolean> {
  try {
    const response = await fetch(`${STRAPI_URL}/api/athletes/${documentId}`, {
      method: "PUT",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        data: {
          fieldingStats: stats,
        },
      }),
    })

    if (!response.ok) {
      const errorText = await response.text()
      console.error("Failed to update fielding stats:", response.status, response.statusText, errorText)
      return false
    }

    return true
  } catch (error) {
    console.error("Error updating fielding stats:", error)
    return false
  }
}

export async function updateAthletePitchingStats(
  documentId: string,
  stats: AthleteStats["pitching"],
  token: string,
): Promise<boolean> {
  try {
    const response = await fetch(`${STRAPI_URL}/api/athletes/${documentId}`, {
      method: "PUT",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        data: {
          pitchingStats: stats,
        },
      }),
    })

    if (!response.ok) {
      const errorText = await response.text()
      console.error("Failed to update pitching stats:", response.status, response.statusText, errorText)
      return false
    }

    return true
  } catch (error) {
    console.error("Error updating pitching stats:", error)
    return false
  }
}

export async function updateAthleteVideos(documentId: string, videos: AthleteVideo[], token: string): Promise<boolean> {
  try {
    const response = await fetch(`${STRAPI_URL}/api/athletes/${documentId}`, {
      method: "PUT",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        data: {
          videos: videos,
        },
      }),
    })

    if (!response.ok) {
      const errorText = await response.text()
      console.error("Failed to update videos:", response.status, response.statusText, errorText)
      return false
    }

    return true
  } catch (error) {
    console.error("Error updating videos:", error)
    return false
  }
}

export async function deleteAthlete(documentId: string, token: string): Promise<boolean> {
  try {
    const response = await fetch(`${STRAPI_URL}/api/athletes/${documentId}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
    })

    return response.ok
  } catch (error) {
    console.error("Error deleting athlete:", error)
    return false
  }
}
