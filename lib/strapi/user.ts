import { STRAPI_URL } from "../constants/client"

export async function updateUser(jwt: string, userId: string, userData: any) {
  const response = await fetch(`${STRAPI_URL}/api/users/${userId}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${jwt}`,
    },
    body: JSON.stringify(userData),
  })

  if (!response.ok) {
    const error = await response.text()
    throw new Error(`Failed to update user: ${error}`)
  }

  return response.json()
}

export async function getUserById(jwt: string, userId: string) {
  const response = await fetch(`${STRAPI_URL}/api/users/${userId}?populate=*`, {
    headers: {
      Authorization: `Bearer ${jwt}`,
    },
  })

  if (!response.ok) {
    throw new Error("Failed to fetch user")
  }

  return response.json()
}
