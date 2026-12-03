import { useEffect, useMemo, useState, type ReactNode } from "react"
import { STR, UNIT_LABEL, type Lang } from "../i18n/strings"
import { SettingsContext, type Settings, type Theme } from "./SettingsContext"
import { readStorage, writeStorage } from "../lib/storage"

const LANG_KEY = "lang"
const THEME_KEY = "theme"

const initialLang = () => {
  return (readStorage(LANG_KEY) ?? "sr") as Lang
}

const initialTheme = () => {
  const stored = readStorage(THEME_KEY)
  if (stored === "light" || stored === "dark") return stored
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"
}

export const SettingsProvider = ({ children }: { children: ReactNode }) => {
  const [lang, setLangState] = useState<Lang>(initialLang)
  const [theme, setTheme] = useState<Theme>(initialTheme)

  useEffect(() => {
    document.documentElement.lang = lang === "sr" ? "sr-Latn" : "en"
  }, [lang])

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark")
  }, [theme])

  const value = useMemo<Settings>(
    () => ({
      lang,
      setLang: (selectedLang) => {
        setLangState(selectedLang)
        writeStorage(LANG_KEY, selectedLang)
      },
      theme,
      toggleTheme: () => {
        const selectedTheme = theme === "dark" ? "light" : "dark"
        setTheme(selectedTheme)
        writeStorage(THEME_KEY, selectedTheme)
      },
      t: STR[lang],
      units: UNIT_LABEL[lang],
    }),
    [lang, theme],
  )

  return <SettingsContext.Provider value={value}>{children}</SettingsContext.Provider>
}
