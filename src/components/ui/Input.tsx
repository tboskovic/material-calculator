import { type ComponentProps } from "react"
import { cn } from "../../lib/utils"

type InputProps = Omit<ComponentProps<"input">, "size"> & {
  label?: string
  error?: string
  containerClassName?: string
}

export const Input = ({
  label,
  error,
  containerClassName,
  type = "text",
  placeholder,
  className,
  ...props
}: InputProps) => {
  return (
    <div className={cn("flex flex-col", containerClassName)}>
      <div className="relative">
        <input
          type={type}
          placeholder={label ? (placeholder ?? " ") : placeholder}
          className={cn(
            "peer h-12 w-full min-w-0 rounded-xl border bg-field px-3.5 text-base text-text transition-colors placeholder:text-light focus:border-accent disabled:opacity-50",
            error ? "border-red-800" : "border-border-strong",
            label && "placeholder:text-transparent focus:placeholder:text-light",
            className,
          )}
          {...props}
        />
        {label && (
          <p
            className={cn(
              "pointer-events-none absolute top-1/2 left-2.5 max-w-[calc(100%-1.25rem)] -translate-y-1/2 truncate bg-linear-to-b from-transparent from-50% to-field to-50% px-1 text-base text-light transition-all",
              "peer-focus:top-0 peer-focus:text-xs peer-focus:font-medium peer-focus:text-accent-text",
              "peer-not-placeholder-shown:top-0 peer-not-placeholder-shown:text-xs peer-not-placeholder-shown:font-medium",
              error && "text-red-800 peer-focus:text-red-800",
            )}
          >
            {label}
          </p>
        )}
      </div>
      {error && (
        <p role="alert" className="pt-0.5 text-xs font-medium text-red-800">
          {error}
        </p>
      )}
    </div>
  )
}
