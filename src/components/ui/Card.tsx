import type { ComponentProps } from "react"
import { cn } from "../../lib/utils"

export const Card = ({ className, ...props }: ComponentProps<"div">) => {
  return <div className={cn("rounded-2xl bg-surface p-4.5", className)} {...props} />
}
