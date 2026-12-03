import { useNavigate } from "react-router"
import { PlusIcon } from "../../../components/icons"
import { Button } from "../../../components/ui/Button"
import type { Schema } from "../../../lib/schemas"
import { useSettings } from "../../../settings/SettingsContext"
import { SchemaCard } from "./SchemaCard"

export const SchemaList = ({ schemas }: { schemas: Schema[] }) => {
  const { t } = useSettings()
  const navigate = useNavigate()

  return (
    <section className="flex flex-col gap-5">
      <div>
        <div className="flex items-center justify-between gap-4">
          <h1 className="font-display text-[28px] leading-[1.15] font-semibold tracking-[-0.02em] md:text-4xl">
            {t.homeTitle}
          </h1>
          <Button variant="secondary" onClick={() => navigate("/new")} className="h-10 gap-1.5 rounded-[10px] px-3.5 text-sm">
            <PlusIcon className="size-4" strokeWidth={2.2} />
            {t.addNew}
          </Button>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {schemas.map((schema) => (
          <SchemaCard key={schema.id} schema={schema} />
        ))}
      </div>
    </section>
  )
}
