import { useMemo } from "react"
import { CheckIcon, CloseIcon, CopyIcon, LinkIcon } from "../../../components/icons"
import { Button } from "../../../components/ui/Button"
import { Modal } from "../../../components/ui/Modal"
import type { Schema } from "../../../lib/schemas"
import { shareUrl } from "../../../lib/share"
import { useCopy } from "../../../lib/useCopy"
import { useSettings } from "../../../settings/SettingsContext"

type ShareModalProps = {
  schema: Schema
  open: boolean
  onClose: () => void
}

export const ShareModal = ({ schema, open, onClose }: ShareModalProps) => {
  const { t } = useSettings()
  const { copied, copy } = useCopy()
  const url = useMemo(() => shareUrl(schema), [schema])

  return (
    <Modal open={open} onClose={onClose}>
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="font-display text-2xl font-semibold tracking-[-0.01em]">
            {t.shareTitle}
          </p>
          <p className="mt-1 text-sm break-words text-light">
            {schema.name} · {t.itemsCount}: {schema.items.length}
          </p>
        </div>
        <Button
          variant="ghost"
          onClick={onClose}
          className="-mt-1 -mr-2 size-10 px-0 text-text hover:bg-surface-2"
        >
          <CloseIcon />
        </Button>
      </div>
      <div className="mt-2 flex h-13 items-center gap-2.5 rounded-xl border border-border-strong bg-field px-3.5">
        <LinkIcon className="size-4.5 text-light" />
        <input
          readOnly
          value={url}
          onFocus={(e) => e.currentTarget.select()}
          className="min-w-0 flex-1 truncate bg-transparent font-mono text-sm text-text"
        />
      </div>

      <Button onClick={() => copy(url)} className="mt-4 h-12 w-full text-base max-md:mb-14">
        {copied ? <CheckIcon className="size-4.5" /> : <CopyIcon className="size-4.5" />}
        {copied ? t.copied : t.copyLink}
      </Button>
    </Modal>
  )
}
