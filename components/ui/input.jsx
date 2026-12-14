import * as React from "react"

import { cn } from "../../lib/utils"

const Input = React.forwardRef(({ className, type, ...props }, ref) => {
  return (
    (<input
      type={type}
      className={cn(
        "flex h-[48px] rounded-md border border-[#2DAECC]/18 focus:border-accent-hover " +
          "font-light bg-[rgba(28,28,34,0.9)] px-4 py-5 text-base placeholder:text-white/55 text-white transition-colors" +
          " outline-none",
        className
      )}
      ref={ref}
      {...props} />)
  );
})
Input.displayName = "Input"

export { Input }
