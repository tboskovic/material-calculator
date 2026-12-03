import { useNavigate } from "react-router"
import { ArrowRightIcon } from "../../../components/icons"
import { Button } from "../../../components/ui/Button"
import { Card } from "../../../components/ui/Card"
import { formatDate, formatNum } from "../../../lib/format"
import { lastUsedOf, type Schema } from "../../../lib/schemas"
import { useSettings } from "../../../settings/SettingsContext"

const PREVIEW_COUNT = 3

export const SchemaCard = ({ schema }: { schema: Schema }) => {
  const { t, lang, units } = useSettings()
  const navigate = useNavigate()

  const preview = schema.items.slice(0, PREVIEW_COUNT)
  const remaining = schema.items.length - PREVIEW_COUNT
  const moreLabel = lang === "sr" ? `+ još ${remaining}` : `+ ${remaining} more`

  const open = () => {
    navigate(`/calculator?schema=${encodeURIComponent(schema.id)}`)
  }

  return (
    <Card className="flex flex-col gap-3.5">
      <div className="min-w-0">
        <h2 className="font-display text-lg font-semibold">{schema.name}</h2>
        <p className="mt-0.5 text-[13px] text-light">{t.itemsCount}: {schema.items.length}</p>
      </div>

      <div className="flex flex-col gap-1.5">
        {preview.map((item, index) => (
          <p key={index} className="flex justify-between gap-3 text-sm">
            <span className="truncate text-light">{item.name}</span>
            <span className="flex-none font-medium tabular-nums">
              {formatNum(item.amount, lang)} {units[item.unit]}
            </span>
          </p>
        ))}
        {remaining > 0 && <p className="text-[13px] text-light">{moreLabel}</p>}
      </div>

      <div className="mt-auto flex items-center justify-between gap-3 border-t border-border pt-2.5">
        <span className="text-xs text-light">
          {t.lastUsed}: {formatDate(lastUsedOf(schema), lang)}
        </span>
        <Button variant="ghost" onClick={open} className="-mr-2 h-10 gap-1.5 rounded-[10px] px-3 text-[15px]">
          {t.calculate}
          <ArrowRightIcon className="size-4.5" />
        </Button>
      </div>
    </Card>
  )
}
