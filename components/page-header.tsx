import type React from "react"
import { cn } from "@/lib/utils"

interface PageHeaderProps {
  children: React.ReactNode
  className?: string
}

export function PageHeader({ children, className }: PageHeaderProps) {
  return (
    <h1
      className={cn(
        "font-anton font-normal uppercase text-white",
        "text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl",
        "leading-tight sm:leading-tight md:leading-tight lg:leading-tight xl:leading-tight",
        className,
      )}
    >
      {children}
    </h1>
  )
}
