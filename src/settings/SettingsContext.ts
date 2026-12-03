import { createContext, useContext } from "react"
import type { Lang, Strings } from "../i18n/strings"
import type { Unit } from "../lib/schemas"

export type Theme = "light" | "dark"

export type Settings = {
  lang: Lang
  setLang: (lang: Lang) => void
  theme: Theme
  toggleTheme: () => void
  t: Strings
  units: Record<Unit, string>
}

export const SettingsContext = createContext<Settings | null>(null)

export function useSettings(): Settings {
  const settings = useContext(SettingsContext)
  return settings as Settings
}
