// lib/strapi/graphql.ts

import { STRAPI_URL } from "../constants/client"

export async function executeGraphQL<T = any>(
  query: string,
  variables?: Record<string, any>,
  token?: string,
): Promise<T> {
  const res = await fetch(`${STRAPI_URL}/graphql`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...(token && { Authorization: `Bearer ${token}` }),
    },
    body: JSON.stringify({ query, variables }),
  })

  const json = await res.json()
  if (json.errors) {
    console.error("GraphQL errors:", json.errors)
    throw new Error("GraphQL query failed")
  }

  return json.data
}
