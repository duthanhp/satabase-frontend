// COMMENTED OUT TO FIX LOCALSTORAGE ERROR
/*
export async function linkStripePurchaseIfAvailable(user: { id: string; email: string }) {
  const stripeSessionId = localStorage.getItem("stripeSessionId")
  if (!stripeSessionId) return

  try {
    const response = await fetch(`${STRAPI_URL}/api/purchases/link-to-user`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        stripeSessionId,
        email: user.email,
        userId: user.id,
      }),
    })

    if (!response.ok) {
      const text = await response.text()
      console.error("❌ Linking purchase failed:", text)
    } else {
      console.log("✅ Stripe purchase linked to user")
      localStorage.removeItem("stripeSessionId")
    }
  } catch (err) {
    console.error("⚠️ Stripe linking error:", err)
  }
}
*/

// Temporary stub function to prevent errors
export async function linkStripePurchaseIfAvailable(user: { id: string; email: string }) {
  console.log("🚧 Stripe linking temporarily disabled")
  return
}
