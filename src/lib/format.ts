import type { Lang } from "../i18n/strings"

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]

const LOCALES: Record<Lang, string> = { sr: "sr-Latn-RS", en: "en-US" }

export const parseNum = (value: string | number | null | undefined): number => {
  const n = parseFloat(String(value ?? "").replace(/\s/g, "").replace(",", "."))
  return Number.isFinite(n) ? n : NaN
}

export const parseAmount = (value: string): number => {
  const s = value.replace(/\s/g, "")
  if (!/^(\d+([.,]\d*)?|[.,]\d+)$/.test(s)) return NaN
  return parseFloat(s.replace(",", "."))
}

export const formatNum = (n: number, lang: Lang, maxDigits = 3): string => {
  if (!Number.isFinite(n)) return "–"
  return n.toLocaleString(LOCALES[lang], { maximumFractionDigits: maxDigits })
}

export const formatInput = (n: number, lang: Lang): string => {
  const s = String(Math.round(n * 1000) / 1000)
  return lang === "sr" ? s.replace(".", ",") : s
}

export const formatDate = (date: string, lang: Lang): string => {
  const parts = date.slice(0, 10).split("-")
  if (parts.length !== 3) return date
  const [year, month, day] = parts
  if (lang === "sr") return `${day}.${month}.${year}.`
  return `${MONTHS[parseInt(month, 10) - 1]} ${parseInt(day, 10)}, ${year}`
}

export const todayIso = (): string => {
  return new Date().toISOString().slice(0, 10)
}
