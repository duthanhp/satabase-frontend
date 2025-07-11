import Link from "next/link"
import { Lock } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

interface VerifiedStatsMessageProps {
  statType: string
}

export function VerifiedStatsMessage({ statType }: VerifiedStatsMessageProps) {
  return (
    <Card>
      <CardContent className="p-8 text-center">
        <div className="flex justify-center mb-4">
          <Lock className="h-12 w-12 text-white" />
        </div>
        <h3 className="text-xl font-normal mb-4 text-white">{statType} Stats Verified</h3>
        <p className="text-white mb-6 max-w-md mx-auto">
          Our coaches have verified the stats on your profile. To add more stats to your profile, please attend another
          showcase.
        </p>
        <Button asChild>
          <Link href="/showcase">See upcoming Showcases</Link>
        </Button>
      </CardContent>
    </Card>
  )
}
