"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Lock } from "lucide-react"
import { useRouter } from "next/navigation"

export function VideoUpgradeMessage() {
  const router = useRouter()

  const handleUpgradeClick = () => {
    router.push("/pricing")
  }

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader className="text-center">
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-gray-100">
          <Lock className="h-8 w-8 text-gray-600" />
        </div>
        <CardTitle className="text-xl font-normal">Video Upload Locked</CardTitle>
        <CardDescription className="text-base">Please upgrade your membership to upload videos</CardDescription>
      </CardHeader>
      <CardContent className="text-center">
        <Button onClick={handleUpgradeClick} className="w-full sm:w-auto">
          Upgrade Membership
        </Button>
      </CardContent>
    </Card>
  )
}
