// lib/strapi/recruiter.ts
import { STRAPI_API_TOKEN, STRAPI_URL } from "../constants/server"

export interface Recruiter {
  id: number
  documentId: string
  firstName: string
  lastName: string
  employer: string
  phone: string
  approved: boolean
  createdAt: string
  updatedAt: string
  url_alias?: {
    url_path: string
  }[]
}

// Not needed for public display - recruiters are not shown publicly
// export async function getRecruiters(): Promise<Recruiter[]> {
//   try {
//     const response = await fetch(`${STRAPI_URL}/api/recruiters?populate=*`, {
//       headers: {
//         Authorization: `Bearer ${STRAPI_API_TOKEN}`,
//         "Content-Type": "application/json",
//       },
//       cache: "no-store",
//     })

//     if (!response.ok) {
//       console.error("Failed to fetch recruiters:", response.status, response.statusText)
//       return []
//     }

//     const data = await response.json()
//     return data.data || []
//   } catch (error) {
//     console.error("Error fetching recruiters:", error)
//     return []
//   }
// }

// The following functions are kept for admin/internal use:
// - getRecruiter() - for individual recruiter profile access
// - createRecruiter() - for recruiter registration/creation
export async function getRecruiter(id: string): Promise<Recruiter | null> {
  try {
    const response = await fetch(`${STRAPI_URL}/api/recruiters/${id}?populate=*`, {
      headers: {
        Authorization: `Bearer ${STRAPI_API_TOKEN}`,
        "Content-Type": "application/json",
      },
      cache: "no-store",
    })

    if (!response.ok) {
      console.error("Failed to fetch recruiter:", response.status, response.statusText)
      return null
    }

    const data = await response.json()
    return data.data || null
  } catch (error) {
    console.error("Error fetching recruiter:", error)
    return null
  }
}

export async function createRecruiter(recruiterData: Partial<Recruiter>, token: string): Promise<Recruiter | null> {
  try {
    const response = await fetch(`${STRAPI_URL}/api/recruiters`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        data: recruiterData,
      }),
    })

    if (!response.ok) {
      console.error("Failed to create recruiter:", response.status, response.statusText)
      return null
    }

    const data = await response.json()
    return data.data || null
  } catch (error) {
    console.error("Error creating recruiter:", error)
    return null
  }
}

export async function createRecruiterProfileWithToken(
  token: string,
  userDocumentId: string,
  profileData: {
    firstName: string
    lastName: string
    employer: string
    phone: string
  },
): Promise<{ data: Recruiter }> {
  try {
    const response = await fetch(`${STRAPI_URL}/api/recruiters`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        data: {
          firstName: profileData.firstName,
          lastName: profileData.lastName,
          employer: profileData.employer,
          phone: profileData.phone,
          recruiterUser: userDocumentId,
        },
      }),
    })

    if (!response.ok) {
      const errorData = await response.json()
      throw new Error(`Failed to create recruiter profile: ${response.status} - ${JSON.stringify(errorData)}`)
    }

    const data = await response.json()
    return { data: data.data }
  } catch (error) {
    console.error("Error creating recruiter profile:", error)
    throw error
  }
}
