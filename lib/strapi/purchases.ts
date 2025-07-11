// lib/strapi/purchases.ts

import { STRAPI_URL } from "../constants/client"
import type { Purchase } from "../types"

export async function linkPurchaseToUser({
  userDocumentId,
  email,
  stripeSessionId,
}: {
  userDocumentId: string
  email: string
  stripeSessionId: string
}): Promise<Purchase> {
  const response = await fetch(`${STRAPI_URL}/api/purchases/link-to-user`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      email,
      stripeSessionId,
      userDocumentId,
    }),
  })

  if (!response.ok) {
    const error = await response.text()
    throw new Error(`Failed to link purchase: ${error}`)
  }

  return response.json()
}

export async function getUserPurchases(jwt: string): Promise<Purchase[]> {
  const res = await fetch(`${STRAPI_URL}/api/purchases?populate=*&filters[buyer][id][$notNull]=true`, {
    headers: {
      Authorization: `Bearer ${jwt}`,
    },
  })

  if (!res.ok) {
    throw new Error("Failed to fetch purchases")
  }

  const data = await res.json()
  return data?.data || []
}
