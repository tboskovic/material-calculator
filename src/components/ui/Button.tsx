import type { ComponentProps } from "react"
import { cn } from "../../lib/utils"

const variantClasses = {
  primary: "bg-accent text-accent-ink hover:bg-accent/90",
  secondary: "border-[1.5px] border-accent bg-transparent text-accent-text hover:bg-accent-soft",
  ghost: "bg-transparent text-accent-text hover:bg-accent-soft",
}

type ButtonProps = ComponentProps<"button"> & {
  variant?: "primary" | "secondary" | "ghost"
}

export const Button = ({ variant = "primary", type = "button", className, ...props }: ButtonProps) => {
  return (
    <button
      type={type}
      className={cn(
        "h-11 gap-2 rounded-xl px-4.5 inline-flex shrink-0 cursor-pointer items-center justify-center font-semibold whitespace-nowrap transition-colors focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg disabled:cursor-not-allowed disabled:opacity-50",
        variantClasses[variant],
        className,
      )}
      {...props}
    />
  )
}
