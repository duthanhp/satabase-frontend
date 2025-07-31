// app/purchase-success/page.tsx
'use client'

import { useEffect, useState } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'

export default function PurchaseSuccessPage() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const sessionId = searchParams.get('session_id')

    if (sessionId) {
      localStorage.setItem('stripeSessionId', sessionId)
    }

    // Optional: redirect after delay
    const timeout = setTimeout(() => {
      router.push('/pricing') // Redirect to dashboard instead of signup
    }, 3000)

    return () => clearTimeout(timeout)
  }, [searchParams, router])

  return (
    <div className="flex flex-col items-center justify-center min-h-screen px-4 py-16">
      <h1 className="text-2xl font-bold text-green-600">Purchase Complete!</h1>
      <p className="mt-2 text-gray-700">Redirecting you to finish account setup...</p>
    </div>
  )
}
