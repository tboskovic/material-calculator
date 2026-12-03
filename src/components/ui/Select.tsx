import { useEffect, useId, useRef, useState, type ComponentProps, type KeyboardEvent } from "react"
import { cn } from "../../lib/utils"
import { CheckIcon, ChevronDownIcon } from "../icons"

export type SelectOption<T extends string> = {
  value: T
  label: string
}

export type SelectProps<T extends string> = Omit<ComponentProps<"button">, "value" | "onChange" | "children"> & {
  value: T | ""
  options: SelectOption<T>[]
  onChange: (value: T) => void
  label?: string
  placeholder?: string
  invalid?: boolean
}

export const Select = <T extends string>({
  value,
  options,
  onChange,
  label,
  placeholder,
  invalid,
  className,
  onKeyDown,
  id,
  ...props
}: SelectProps<T>) => {
  const generatedId = useId()
  const buttonId = id ?? generatedId
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState(-1)
  const rootRef = useRef<HTMLDivElement>(null)
  const buttonRef = useRef<HTMLButtonElement>(null)
  const listId = useId()
  const optionId = (index: number) => `${listId}-${index}`
  const selectedIndex = options.findIndex((option) => option.value === value)
  const selected = options[selectedIndex]

  useEffect(() => {
    if (!open) return
    const onPointerDown = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener("pointerdown", onPointerDown)
    return () => document.removeEventListener("pointerdown", onPointerDown)
  }, [open])

  useEffect(() => {
    if (open && active >= 0) document.getElementById(optionId(active))?.scrollIntoView({ block: "nearest" })
  })

  const openList = () => {
    setActive(selectedIndex >= 0 ? selectedIndex : 0)
    setOpen(true)
  }

  const choose = (index: number) => {
    const option = options[index]
    if (option) onChange(option.value)
    setOpen(false)
    buttonRef.current?.focus()
  }

  const handleKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
    onKeyDown?.(e)
    if (e.defaultPrevented) return

    const last = options.length - 1

    switch (e.key) {
      case "ArrowDown":
      case "ArrowUp":
        e.preventDefault()
        if (!open) openList()
        else setActive((i) => (e.key === "ArrowDown" ? Math.min(last, i + 1) : Math.max(0, i - 1)))
        break
      case "Home":
      case "End":
        if (!open) return
        e.preventDefault()
        setActive(e.key === "Home" ? 0 : last)
        break
      case "Enter":
      case " ":
        e.preventDefault()
        if (!open) openList()
        else choose(active)
        break
      case "Escape":
        if (!open) return
        e.preventDefault()
        setOpen(false)
        break
      case "Tab":
        setOpen(false)
        break
    }
  }

  return (
    <div ref={rootRef} className={cn("relative min-w-0", className)}>
      <div className="relative">
        <button
          ref={buttonRef}
          id={buttonId}
          type="button"
          role="combobox"
          onClick={() => (open ? setOpen(false) : openList())}
          onKeyDown={handleKeyDown}
          onKeyUp={(e) => e.key === " " && e.preventDefault()}
          className={cn(
            "peer group/select flex h-12 w-full min-w-0 cursor-pointer items-center rounded-xl border bg-field pr-10 pl-3.5 text-left text-base text-text transition-colors focus:border-accent disabled:cursor-not-allowed disabled:opacity-50",
            invalid ? "border-red-800" : open ? "border-accent" : "border-border-strong",
          )}
          {...props}
        >
          <span
            className={cn("truncate", !selected && (label ? "text-transparent group-focus/select:text-light" : "text-light"))}
          >
            {selected?.label ?? placeholder}
          </span>
          <ChevronDownIcon
            className={cn(
              "pointer-events-none absolute top-1/2 right-3 size-4.5 -translate-y-1/2 text-light transition-transform",
              open && "rotate-180",
            )}
          />
        </button>
        {label && (
          <p
            className={cn(
              "pointer-events-none absolute top-1/2 left-2.5 max-w-[calc(100%-3.25rem)] -translate-y-1/2 truncate bg-linear-to-b from-transparent from-50% to-field to-50% px-1 text-base text-light transition-all",
              "peer-focus:top-0 peer-focus:text-xs peer-focus:font-medium peer-focus:text-accent-text",
              (selected || open) && "top-0 text-xs font-medium",
              open && "text-accent-text",
              invalid && "text-red-800 peer-focus:text-red-800",
            )}
          >
            {label}
          </p>
        )}
      </div>

      <div
        id={listId}
        role="listbox"
        tabIndex={-1}
        hidden={!open}
        className="absolute top-full right-0 left-0 z-20 mt-1.5 max-h-64 overflow-y-auto rounded-xl border border-border bg-surface p-1.5 shadow-lg"
      >
        {options.map((option, index) => {
          const isSelected = index === selectedIndex
          return (
            <div
              key={option.value}
              id={optionId(index)}
              role="option"
              onMouseEnter={() => setActive(index)}
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => choose(index)}
              className={cn(
                "flex min-h-11 cursor-pointer items-center justify-between gap-2 rounded-lg px-3 py-2 text-base",
                index === active && "bg-surface-2",
                isSelected && "font-semibold text-accent-text",
              )}
            >
              <span className="min-w-0 break-words">{option.label}</span>
              {isSelected && <CheckIcon className="size-4.5" />}
            </div>
          )
        })}
      </div>
    </div>
  )
}
