import { UNITS, type SchemaContent, type Unit } from "./schemas"

type SharedItem = [string, number, Unit]

const toBase64Url = (text: string) => {
  let binary = ""
  new TextEncoder().encode(text).forEach((byte) => {
    binary += String.fromCharCode(byte)
  })
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "")
}

const fromBase64Url = (value: string) => {
  const binary = atob(value.replace(/-/g, "+").replace(/_/g, "/"))
  return new TextDecoder().decode(Uint8Array.from(binary, (char) => char.charCodeAt(0)))
}

const isSharedItem = (value: unknown): value is SharedItem => {
  if (!Array.isArray(value) || value.length !== 3) return false
  const [name, amount, unit] = value
  return (
    typeof name === "string" &&
    name.trim() !== "" &&
    typeof amount === "number" &&
    Number.isFinite(amount) &&
    amount >= 0 &&
    (UNITS as readonly unknown[]).includes(unit)
  )
}

export const encodeSchema = ({ name, items }: SchemaContent): string => {
  return toBase64Url(JSON.stringify({ n: name, i: items.map((item) => [item.name, item.amount, item.unit]) }))
}

export const decodeSchema = (value: string): SchemaContent | null => {
  try {
    const data = JSON.parse(fromBase64Url(value))
    const name = typeof data?.n === "string" ? data.n.trim() : ""
    const items: unknown = data?.i
    if (!name || !Array.isArray(items) || !items.length || !items.every(isSharedItem)) return null
    return { name, items: items.map(([itemName, amount, unit]) => ({ name: itemName.trim(), amount, unit })) }
  } catch {
    return null
  }
}

export const shareUrl = (schema: SchemaContent): string => {
  return `${window.location.origin}/new#${encodeSchema(schema)}`
}
