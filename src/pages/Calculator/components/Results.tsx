import { useState } from "react"
import { LinkIcon } from "../../../components/icons"
import { Button } from "../../../components/ui/Button"
import { Card } from "../../../components/ui/Card"
import { formatNum } from "../../../lib/format"
import type { Schema } from "../../../lib/schemas"
import { useCopy } from "../../../lib/useCopy"
import { useSettings } from "../../../settings/SettingsContext"
import { ShareModal } from "./ShareModal"

type ResultsProps = {
  schema: Schema
  quality: number
}

export const Results = ({ schema, quality }: ResultsProps) => {
  const { t, lang, units } = useSettings()
  const { copied, copy } = useCopy()
  const [sharing, setSharing] = useState(false)
  const qualityLabel = formatNum(quality, lang)

  const total = (amount: number) => formatNum(amount * quality, lang, 2)

  const handleCopy = () => {
    const schemaItems = schema.items.map((item) => `• ${item.name} = ${total(item.amount)} ${units[item.unit]}`)
    copy([`${schema.name} × ${qualityLabel}`, ...schemaItems].join("\n"))
  }

  return (
    <Card>
      <div className="flex max-md:flex-col-reverse items-start justify-between gap-3 pb-3">
        <div className="min-w-0">
          <p className="font-display text-lg font-semibold">{t.results}</p>
          <p className="mt-0.5 text-[13px] break-words text-light">
            {schema.name} · {qualityLabel} {t.pieces}
          </p>
        </div>
        <div className="max-md:w-full justify-end flex flex-none gap-2">
          <Button
            variant="secondary"
            onClick={handleCopy}
            className="h-11 rounded-[10px] px-3.5 text-sm"
          >
            {copied ? t.copied : t.copyList}
          </Button>
          <Button
            variant="secondary"
            onClick={() => setSharing(true)}
            className="h-11 gap-1.5 rounded-[10px] px-3.5 text-sm"
          >
            <LinkIcon className="size-4" />
            {t.share}
          </Button>
        </div>
      </div>

      <div>
        {schema.items.map((item, index) => (
          <div key={index} className="flex items-center justify-between gap-4 border-t border-border py-3">
            <div className="min-w-0">
              <p className="font-medium break-words">{item.name}</p>
              <p className="text-[13px] text-light">
                {formatNum(item.amount, lang)} {units[item.unit]} × {qualityLabel}
              </p>
            </div>
            <p className="flex-none text-right whitespace-nowrap">
              <span className="font-display text-[22px] font-semibold">{total(item.amount)}</span>
              <span className="ml-1 text-sm text-light">{units[item.unit]}</span>
            </p>
          </div>
        ))}
      </div>

      <ShareModal schema={schema} open={sharing} onClose={() => setSharing(false)} />
    </Card>
  )
}
