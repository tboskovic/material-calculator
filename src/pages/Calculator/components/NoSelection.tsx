import { ArrowRightIcon } from "../../../components/icons"
import type { Schema } from "../../../lib/schemas"
import { useSettings } from "../../../settings/SettingsContext"

type NoSelectionProps = {
  schemas: Schema[]
  onSelect: (id: string) => void
}

export const NoSelection = ({ schemas, onSelect }: NoSelectionProps) => {
  const { t } = useSettings()

  return (
    <div className="flex flex-col gap-4">
      <div>
        <p className="font-display text-lg font-semibold">{t.pickTitle}</p>
        <p className="mt-1 text-[15px] leading-normal text-light">{t.pickBody}</p>
      </div>

      <div className="flex flex-col gap-2.5">
        {schemas.map((schema) => (
          <button
            key={schema.id}
            type="button"
            onClick={() => onSelect(schema.id)}
            className="flex min-h-13 w-full cursor-pointer items-center justify-between gap-3 rounded-xl bg-surface px-4 py-2.5 text-left transition-colors hover:bg-surface-2 focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
          >
            <span className="min-w-0">
              <span className="block font-semibold break-words">{schema.name}</span>
              <span className="block text-[13px] text-light">{t.itemsCount}: {schema.items.length}</span>
            </span>
            <ArrowRightIcon className="size-4.5 text-accent-text" />
          </button>
        ))}
      </div>
    </div>
  )
}
