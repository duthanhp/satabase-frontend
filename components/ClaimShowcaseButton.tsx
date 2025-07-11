"use client"

import { useState } from "react"

type Props = {
  showcaseId: string
  token: string // user's JWT
}

export function ClaimShowcaseButton({ showcaseId, token }: Props) {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle")
  const [message, setMessage] = useState("")

  const claim = async () => {
    setStatus("loading")

    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_STRAPI_URL}/api/showcases/${showcaseId}/claim`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      })

      const data = await res.json()

      if (!res.ok) {
        throw new Error(data.error?.message || "Something went wrong")
      }

      setStatus("success")
      setMessage(data.message || "Ticket claimed!")
    } catch (err: any) {
      setStatus("error")
      setMessage(err.message)
    }
  }

  return (
    <div>
      <button onClick={claim} disabled={status === "loading"} className="bg-blue-600 text-white px-4 py-2 rounded">
        {status === "loading" ? "Claiming..." : "Attend"}
      </button>
      {message && (
        <p className={`mt-2 text-sm ${status === "success" ? "text-green-600" : "text-red-600"}`}>{message}</p>
      )}
    </div>
  )
}
