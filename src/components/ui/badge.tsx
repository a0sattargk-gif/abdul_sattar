import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const badgeVariants = cva(
  "inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold tracking-wide transition-colors focus:outline-none focus:ring-2 focus:ring-emerald-brand-500 focus:ring-offset-2",
  {
    variants: {
      variant: {
        default:
          "border-navy-200 bg-white text-navy-900 shadow-sm",
        secondary:
          "border-navy-200 bg-navy-50 text-navy-800",
        destructive:
          "border-transparent bg-red-600 text-white shadow-sm",
        outline:
          "border-navy-300 text-navy-900 bg-white",
        emerald:
          "border-emerald-brand-600/40 bg-white text-emerald-brand-700 font-bold shadow-xs",
        emeraldSolid:
          "border-transparent bg-emerald-brand-600 text-white font-bold shadow-sm",
        navyMuted:
          "border-navy-200 bg-navy-100 text-navy-800",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  )
}

export { Badge, badgeVariants }

