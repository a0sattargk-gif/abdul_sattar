import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl text-sm font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default:
          "bg-emerald-brand-600 text-white font-bold shadow-[0_10px_25px_-6px_rgba(5,150,105,0.45)] hover:bg-emerald-brand-700 hover:shadow-[0_14px_30px_-6px_rgba(5,150,105,0.55)] active:scale-[0.98]",
        destructive:
          "bg-rose-600 text-white shadow-sm hover:bg-rose-700 active:scale-[0.98]",
        outline:
          "border border-navy-200 bg-white text-navy-900 shadow-sm hover:border-navy-300 hover:bg-navy-50 active:scale-[0.98]",
        secondary:
          "border border-navy-200 bg-navy-900 text-white shadow-sm hover:bg-navy-800 active:scale-[0.98]",
        ghost:
          "text-navy-800 hover:bg-navy-100 hover:text-navy-950",
        link:
          "text-emerald-brand-700 underline-offset-4 hover:underline hover:text-emerald-brand-800",
        emerald:
          "bg-emerald-brand-600 text-white font-bold shadow-[0_10px_25px_-6px_rgba(5,150,105,0.45)] hover:bg-emerald-brand-700 hover:shadow-[0_14px_30px_-6px_rgba(5,150,105,0.55)] active:scale-[0.98]",
        emeraldOutline:
          "border border-emerald-brand-600 bg-white text-emerald-brand-700 hover:bg-emerald-brand-600 hover:text-white font-semibold active:scale-[0.98]",
      },
      size: {
        default: "h-11 px-5 py-2.5",
        sm: "h-9 rounded-lg px-3.5 text-xs",
        lg: "h-12 rounded-2xl px-7 text-base tracking-wide",
        icon: "h-10 w-10 rounded-xl",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button"
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    )
  }
)
Button.displayName = "Button"

export { Button, buttonVariants }

