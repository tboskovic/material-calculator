import { useEffect, useRef, type ComponentProps } from "react"
import { cn } from "../../lib/utils"

type ModalProps = Omit<ComponentProps<"dialog">, "open" | "onClose"> & {
  open: boolean
  onClose: () => void
}

export const Modal = ({ open, onClose, className, children, ...props }: ModalProps) => {
  const ref = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    if (open && !dialog.open) dialog.showModal()
    if (!open && dialog.open) dialog.close()
  }, [open])

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
      className={cn(
        "m-auto w-full max-w-md overflow-y-auto rounded-2xl bg-surface p-0 text-text shadow-xl backdrop:bg-black/45",
        "max-md:mb-0 max-md:max-w-full max-md:rounded-t-3xl max-md:rounded-b-none",
        className,
      )}
      {...props}
    >
      <div className="p-6 md:p-7">{children}</div>
    </dialog>
  )
}
