import { MinusIcon, PlusIcon } from "../../../components/icons"
import { Button } from "../../../components/ui/Button"
import { Input } from "../../../components/ui/Input"
import { cn } from "../../../lib/utils"
import { useSettings } from "../../../settings/SettingsContext"

const DEFINED_QUANTITIES = [1, 5, 10, 25, 50, 100]

type QuantityPickerProps = {
  value: number
  quality: number
  onChange: (value: number) => void
}

export const QuantityPicker = ({ value, quality, onChange }: QuantityPickerProps) => {
  const { t } = useSettings()
  const valid = Number.isFinite(quality)

  const updateQuantity = (quantity: number) => {
    const base = valid ? quality : 0
    onChange(Math.max(0, base + quantity))
  }

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-col gap-1.5">
        <div className="flex items-center gap-2">
          <Button
            variant="secondary"
            onClick={() => updateQuantity(-1)}
            title={t.decrease}
            className="h-14 w-13 px-0"
          >
            <MinusIcon className="size-5" />
          </Button>
          <Input
            label={t.calcFor}
            value={value}
            onChange={(e) => onChange(Number(e.target.value))}
            inputMode="decimal"
            autoComplete="off"
            containerClassName="min-w-0 flex-1"
            className="h-14 border-[1.5px] border-accent text-center font-display text-[28px] font-semibold tabular-nums"
          />
          <Button
            variant="secondary"
            onClick={() => updateQuantity(1)}
            title={t.increase}
            className="h-14 w-13 px-0"
          >
            <PlusIcon className="size-5" />
          </Button>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {DEFINED_QUANTITIES.map((preset) => {
          const active = valid && quality === preset
          return (
            <button
              key={preset}
              type="button"
              onClick={() => onChange(preset)}
              className={cn(
                "h-9 min-w-11 cursor-pointer rounded-full border-[1.5px] px-3.5 text-sm font-semibold tabular-nums transition-colors ",
                active
                  ? "border-accent bg-accent text-accent-ink"
                  : "border-border-strong bg-transparent text-text hover:bg-surface-2",
              )}
            >
              {preset}
            </button>
          )
        })}
      </div>
    </div>
  )
}
