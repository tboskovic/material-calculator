import { useEffect, useState } from "react"
import { useLocation, useNavigate } from "react-router"
import { Button } from "../../components/ui/Button"
import { Input } from "../../components/ui/Input"
import { addSchema, type SchemaItem } from "../../lib/schemas"
import { decodeSchema } from "../../lib/share"
import { useSettings } from "../../settings/SettingsContext"
import { ItemRow } from "./components/ItemRow"

export const CreateSchema = () => {
  const { t } = useSettings()
  const navigate = useNavigate()
  const { hash } = useLocation()
  const [shared] = useState(() => decodeSchema(hash.slice(1)))
  const [name, setName] = useState(() => shared?.name ?? "")
  const [items, setItems] = useState<(SchemaItem & { key: string })[]>(
    () => shared?.items.map((item) => ({ ...item, key: crypto.randomUUID() })) ?? [],
  )
  const [attempted, setAttempted] = useState(false)

  useEffect(() => {
    if (hash) navigate({ hash: "" }, { replace: true })
  }, [hash, navigate])

  const nameMissing = !name.trim()
  const itemsInvalid = !items.length || items.some((item) => !item.name.trim())
  const showError = attempted && (nameMissing || itemsInvalid)
  console.log({ items })
  const addItem = (item: SchemaItem) => {
    console.log("Adding item:", { item })
    setItems((prev) => [{ ...item, key: crypto.randomUUID() }, ...prev])
  }

  const updateItem = (key: string, update: Partial<SchemaItem>) => {
    setItems((prev) => prev.map((item) => (item.key === key ? { ...item, ...update } : item)))
  }

  const removeItem = (key: string) => {
    setItems((prev) => prev.filter((item) => item.key !== key))
  }

  const save = () => {
    if (nameMissing || itemsInvalid) {
      setAttempted(true)
      return
    }

    addSchema({
      id: crypto.randomUUID(),
      name: name.trim(),
      date: new Date().toISOString(),
      items: items.map((item) => ({ name: item.name.trim(), amount: item.amount, unit: item.unit })),
    })
    navigate("/")
  }

  return (
    <div className="mx-auto flex w-full max-w-210 flex-col gap-5 max-md:flex-1">
      <div>
        <p className="font-display text-3xl font-semibold tracking-[-0.02em] md:text-4xl">
          {t.createTitle}
        </p>
      </div>

      <Input
        label={t.nameLabel}
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder={t.namePh}
        autoComplete="off"
      />

      <div className="-mt-2 flex flex-col gap-1 max-md:flex-1">
        <p>
          {t.addItem}
        </p>
        <ItemRow action="add" onAction={(item) => item && addItem(item)} />

        {items.length ? (
          <div className="flex flex-col gap-1">
            <p>{t.itemsLabel}</p>
            {items.map((item) => (
              <ItemRow
                key={item.key}
                action="remove"
                item={item}
                nameInvalid={attempted && !item.name.trim()}
                onChange={(patch) => updateItem(item.key, patch)}
                onAction={() => removeItem(item.key)}
              />
            ))}
          </div>
        ) : null}
      </div>

      <div className="flex flex-col gap-4 border-t border-border pt-5">
        {showError && (
          <p role="alert" className="text-sm font-medium text-red-800">
            {t.error}
          </p>
        )}
        <div className="flex flex-col-reverse gap-2.5 md:flex-row md:justify-end">
          <Button variant="secondary" onClick={() => navigate("/")} className="w-full md:w-auto">
            {t.cancel}
          </Button>
          <Button onClick={save} className="w-full md:w-auto">
            {t.save}
          </Button>
        </div>
      </div>
    </div>
  )
}
