import { Select, type SelectProps } from "../../../components/ui/Select"
import { UNITS, type Unit } from "../../../lib/schemas"
import { useSettings } from "../../../settings/SettingsContext"

type UnitSelectProps = Omit<SelectProps<Unit>, "value" | "onChange" | "options"> & {
  value: Unit | null
  onChange: (unit: Unit) => void
}

export const UnitSelect = ({ value, onChange, ...props }: UnitSelectProps) => {
  const { units } = useSettings()

  return (
    <Select
      value={value || ""}
      onChange={onChange}
      options={UNITS.map((unit) => ({ value: unit, label: units[unit] }))}
      {...props}
    />
  )
}
