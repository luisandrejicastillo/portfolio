import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva } from "class-variance-authority";

import { cn } from "../../lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center whitespace-nowrap rounded-[8px] text-base font-bold " +
    "ring-offset-white transition-all duration-250",
  {
    variants: {
      variant: {
        default: "border border-[#34BDEB]/35 bg-[linear-gradient(135deg,#299AD4_0%,#34BDEB_58%,#2DAECC_100%)] text-primary font-extrabold shadow-[0_12px_34px_rgba(41,154,212,0.28)] hover:border-[#F5D45D]/55 hover:bg-[linear-gradient(135deg,#F0B45C_0%,#F5D45D_100%)] hover:shadow-[0_14px_38px_rgba(245,212,93,0.24)] hover:-translate-y-[2px]",
        primary: "bg-primary text-white",
        outline: "border border-[#34BDEB]/35 bg-[linear-gradient(135deg,rgba(41,154,212,0.92),rgba(52,189,235,0.96))] text-primary shadow-[0_12px_34px_rgba(41,154,212,0.24)] hover:border-[#F5D45D]/55 hover:bg-[linear-gradient(135deg,#F0B45C,#F5D45D)] hover:shadow-[0_14px_38px_rgba(245,212,93,0.22)] hover:-translate-y-[2px]",
      },
      size: {
        default: "h-[44px] px-6",
        md: "h-[48px] px-6",
        lg: "h-[56px] px-8 text-sm uppercase tracking-[2px]",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

const Button = React.forwardRef(({ className, variant, size, asChild = false, ...props }, ref) => {
  const Comp = asChild ? Slot : "button"
  return (
    (<Comp
      className={cn(buttonVariants({ variant, size, className }))}
      ref={ref}
      {...props} />)
  );
})
Button.displayName = "Button"

export { Button, buttonVariants }
