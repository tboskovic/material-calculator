import { useRef, useState, type KeyboardEvent } from "react"
import { PlusIcon, TrashIcon } from "../../../components/icons"
import { Button } from "../../../components/ui/Button"
import { Input } from "../../../components/ui/Input"
import { formatInput, parseAmount } from "../../../lib/format"
import type { SchemaItem, Unit } from "../../../lib/schemas"
import { useSettings } from "../../../settings/SettingsContext"
import { UnitSelect } from "./UnitSelect"
import { cn } from "../../../lib/utils"

type ItemRowProps = {
  action: "add" | "remove"
  onAction: (item?: SchemaItem) => void
  onChange?: (patch: Partial<SchemaItem>) => void
  item?: SchemaItem
  nameInvalid?: boolean
}

type Errors = { name: boolean; amount: boolean }

const NO_ERRORS: Errors = { name: false, amount: false }

const validateName = (value: string) => !value.trim()
const validateAmount = (value: string) => !(parseAmount(value) > 0)
const validateUnit = (value: Unit | null) => !value

export const ItemRow = ({ action, onAction, item, onChange, nameInvalid }: ItemRowProps) => {
  const { t, lang } = useSettings()
  const isAdd = action === "add"
  const [name, setName] = useState(item?.name ?? "")
  const [amount, setAmount] = useState(item ? formatInput(item.amount, lang) : "")
  const [unit, setUnit] = useState<Unit | null>(item?.unit ?? null)
  const [errors, setErrors] = useState<Errors>(NO_ERRORS)
  const nameRef = useRef<HTMLInputElement>(null)
  const amountRef = useRef<HTMLInputElement>(null)

  const add = () => {
    const checkErrors = { name: validateName(name), amount: validateAmount(amount), unit: validateUnit(unit) }
    setErrors(checkErrors)

    if (checkErrors.name || checkErrors.amount || checkErrors.unit) {
      ; (checkErrors.name ? nameRef : amountRef).current?.focus()
      return
    }

    if (unit) {
      onAction({ name: name.trim(), amount: parseAmount(amount), unit })
    }
    setName("")
    setAmount("")
    nameRef.current?.focus()
  }

  const changeName = (value: string) => {
    setName(value)
    setErrors((prev) => ({ ...prev, name: !isAdd && validateName(value) }))
    if (!isAdd) onChange?.({ name: value })
  }

  const changeAmount = (value: string) => {
    setAmount(value)
    const isInvalid = validateAmount(value)
    setErrors((prev) => ({ ...prev, amount: !isAdd && isInvalid }))
    if (!isAdd && !isInvalid) onChange?.({ amount: parseAmount(value) })
  }

  const changeUnit = (value: Unit) => {
    setUnit(value)
    if (!isAdd) onChange?.({ unit: value })
  }

  const onButtonClick = () => {
    if (isAdd) add()
    else onAction()
  }

  const onKeyDown = (e: KeyboardEvent) => {
    if (!isAdd || e.key !== "Enter") return
    e.preventDefault()
    add()
  }

  const nameError = errors.name || !!nameInvalid ? t.itemNameError : undefined
  const amountError = errors.amount ? t.amountError : undefined
  const buttonLabel = isAdd ? t.addItem : t.removeItem

  return (
    <div className={cn("flex flex-col gap-4 rounded-[14px] p-3 md:flex-row md:items-start bg-surface", isAdd ? "border border-accent" : "")}>
      <Input
        ref={nameRef}
        value={name}
        onChange={(e) => changeName(e.target.value)}
        onKeyDown={onKeyDown}
        label={t.itemNameAria}
        error={nameError}
        autoComplete="off"
        containerClassName="md:flex-1"
      />
      <div className="flex items-start gap-2">
        <Input
          ref={amountRef}
          value={amount}
          onChange={(e) => changeAmount(e.target.value)}
          onKeyDown={onKeyDown}
          inputMode="decimal"
          label={t.amountLabel}
          error={amountError}
          autoComplete="off"
          containerClassName="flex-1 md:w-35 md:flex-none"
        />
        <UnitSelect
          value={unit}
          onChange={changeUnit}
          onKeyDown={onKeyDown}
          label={t.unitLabel}
          className="flex-1 md:w-35 md:flex-none"
        />
        <Button
          variant="ghost"
          onClick={onButtonClick}
          title={buttonLabel}
          className="mt-0.5 size-11 shrink-0 px-0 text-text hover:bg-surface-2"
        >
          {isAdd ? <PlusIcon className="size-5" /> : <TrashIcon className="size-5" />}
        </Button>
      </div>
    </div>
  )
}
