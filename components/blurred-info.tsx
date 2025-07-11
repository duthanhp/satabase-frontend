import Link from "next/link"
import { Button } from "@/components/ui/button"

interface BlurredInfoProps {
  message: string
  actionHref: string
  actionText: string
}

export function BlurredInfo({ message }: BlurredInfoProps) {
  return (
    <div className="relative rounded-lg border p-6 bg-muted/30 backdrop-blur-sm">
      <div className="absolute inset-0 bg-background/40 backdrop-blur-sm rounded-lg flex flex-col items-center justify-center p-4 z-20">
        <p className="text-center mb-4 font-medium text-white">{message}</p>
      </div>
      <div className="blur-sm z-10">
        <div className="h-24 space-y-2">
          <div className="h-4 w-full bg-muted rounded"></div>
          <div className="h-4 w-3/4 bg-muted rounded"></div>
          <div className="h-4 w-full bg-muted rounded"></div>
          <div className="h-4 w-2/3 bg-muted rounded"></div>
        </div>
      </div>
    </div>
  )
}
