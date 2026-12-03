import { useEffect, useState } from "react"
import { useSearchParams } from "react-router"
import { Card } from "../../components/ui/Card"
import { Select } from "../../components/ui/Select"
import { updateSchemaLastUsed, useSchemas } from "../../lib/schemas"
import { useSettings } from "../../settings/SettingsContext"
import { NoSchemas } from "./components/NoSchemas"
import { NoSelection } from "./components/NoSelection"
import { QuantityPicker } from "./components/QuantityPicker"
import { Results } from "./components/Results"

export const Calculator = () => {
  const { t } = useSettings()
  const schemas = useSchemas()
  const [searchParams, setSearchParams] = useSearchParams()
  const paramId = searchParams.get("schema")
  const [selectedId, setSelectedId] = useState(() => paramId ?? "")
  const [quality, setQuality] = useState(1)

  useEffect(() => {
    if (!paramId) return
    updateSchemaLastUsed(paramId)
    setSearchParams({}, { replace: true })
  }, [paramId, setSearchParams])


  const schema = schemas.find((s) => s.id === selectedId)

  return (
    <div className="flex flex-col">
      <div>
        <p className="font-display text-3xl pb-3 font-semibold tracking-[-0.02em] md:text-4xl">
          {t.calcTitle}
        </p>
      </div>

      {!schemas.length ? (
        <NoSchemas />
      ) : (
        <div className="flex flex-col gap-5 md:flex-row md:items-start">
          <Card className="flex flex-col gap-5 md:w-90 md:flex-none">
            <Select
              value={schema?.id ?? ""}
              onChange={setSelectedId}
              label={t.chooseLabel}
              placeholder={t.choosePh}
              options={schemas.map((s) => ({ value: s.id, label: s.name }))}
            />

            {schema && <QuantityPicker value={quality} quality={quality} onChange={setQuality} />}
          </Card>

          <div className="min-w-0 md:flex-1">
            {schema ? (
              <Results schema={schema} quality={quality} />
            ) : (
              <NoSelection schemas={schemas} onSelect={setSelectedId} />
            )}
          </div>
        </div>
      )}
    </div>
  )
}
