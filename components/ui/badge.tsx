import React from "react"
import { cva } from "class-variance-authority"
import { cn } from "@/lib/utils"

const badgeVariants = cva(
  "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-normal transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
  {
    variants: {
      variant: {
        default: "border-transparent bg-primary text-primary-foreground",
        secondary: "border-transparent bg-secondary text-secondary-foreground",
        destructive: "border-transparent bg-destructive text-destructive-foreground",
        outline: "text-foreground",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
)

export interface BadgeProps extends React.ComponentPropsWithoutRef<"div"> {
  variant?: "default" | "secondary" | "destructive" | "outline"
  className?: string
}

const Badge = React.forwardRef<HTMLDivElement, BadgeProps>(
  ({ className, variant = "default", ...props }: BadgeProps, ref: React.ForwardedRef<HTMLDivElement>) => {
    return <div ref={ref} className={cn(badgeVariants({ variant }), className)} {...props} />
  },
)

Badge.displayName = "Badge"

export { Badge, badgeVariants }
