import { useNavigate } from "react-router"
import { CalculatorIcon, PlusIcon } from "../../../components/icons"
import { Button } from "../../../components/ui/Button"
import { Card } from "../../../components/ui/Card"
import { formatNum } from "../../../lib/format"
import { useSettings } from "../../../settings/SettingsContext"

const EXAMPLE_GRID = "grid grid-cols-[minmax(0,1fr)_72px_84px] gap-2 border-t border-border"
const EXAMPLE_ITEMS = [
  { label: "primer", amount: 0.12, unit: "l" },
  { label: "wallPaint", amount: 0.25, unit: "l" },
  { label: "filler", amount: 0.3, unit: "kg" }
] as const
const EXAMPLE_TOTAL = 40;

export const EmptyState = () => {
  const { t, lang, units } = useSettings()
  const navigate = useNavigate()

  return (
    <section className="mt-2 flex flex-col gap-7 lg:mx-auto lg:mt-14 lg:max-w-260 lg:flex-row lg:items-center lg:gap-16">
      <div className="flex min-w-0 flex-1 flex-col gap-4.5">
        <div className="relative">
          <CalculatorIcon className="size-8 text-accent-text absolute left-0 md:top-1/2 transform md:-translate-y-1/2" />
          <p className="font-display text-[30px] leading-[1.1] font-semibold tracking-[-0.02em] lg:text-[46px] indent-10">
            {t.emptyTitle}
          </p>
        </div>
        <p className="text-base leading-[1.6] text-light">{t.emptyBody}</p>
        <div className="flex flex-col gap-3.5 pt-1 lg:items-start">
          <Button onClick={() => navigate("/new")}>
            <PlusIcon className="size-4.5" />
            {t.emptyCta}
          </Button>
        </div>
      </div>

      <div className="flex flex-none flex-col gap-4 lg:w-105">
        <Card>
          <p className="pb-3">
            <span className="block text-xs font-semibold tracking-[0.08em] text-accent-text uppercase">
              {t.exKicker}
            </span>
            <span className="mt-0.5 block font-display text-lg font-semibold">{t.exName}</span>
          </p>

          <div
            className={`${EXAMPLE_GRID} py-2 text-xs font-semibold tracking-[0.06em] text-light uppercase`}
          >
            <span>{t.itemCol}</span>
            <span className="text-right">1 {units.m2}</span>
            <span className="text-right text-accent-text">
              {formatNum(EXAMPLE_TOTAL, lang)} {units.m2}
            </span>
          </div>

          {EXAMPLE_ITEMS.map((item) => (
            <div key={item.label} className={`${EXAMPLE_GRID} items-baseline py-2.5 tabular-nums`}>
              <span className="text-sm">{t.exItems[item.label]}</span>
              <span className="text-right text-sm text-light">
                {formatNum(item.amount, lang)} {units[item.unit as keyof typeof units]}
              </span>
              <span className="text-right font-display text-[17px] font-semibold">
                {formatNum(item.amount * EXAMPLE_TOTAL, lang)} {units[item.unit as keyof typeof units]}
              </span>
            </div>
          ))}
        </Card>
        <div className="flex flex-col text-sm text-light">
          <p>{t.aditionalNote}</p>
        </div>
      </div>
    </section>
  )
}
