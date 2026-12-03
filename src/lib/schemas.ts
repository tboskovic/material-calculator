import { useSyncExternalStore } from "react"
import { todayIso } from "./format"

export const UNITS = ["kg", "g", "t", "l", "ml", "m", "m2", "m3", "pcs", "pack"] as const

export type Unit = (typeof UNITS)[number]

export type SchemaItem = {
  name: string
  amount: number
  unit: Unit
}

export type Schema = {
  id: string
  name: string
  date: string
  items: SchemaItem[]
  lastUsed?: string
}

export const STORAGE_KEY = "schemas"
const EMPTY: Schema[] = []
const listeners = new Set<() => void>()

let cachedSchemas: string | null | undefined
let cached: Schema[] = EMPTY

const parse = (raw: string | null): Schema[] => {
  if (!raw) return EMPTY
  try {
    const value = JSON.parse(raw)
    return Array.isArray(value) ? value : EMPTY
  } catch {
    return EMPTY
  }
}

const readSchemas = (): Schema[] => {
  let schemas;
  try {
    schemas = localStorage.getItem(STORAGE_KEY)
  } catch {
    schemas = null
  }
  if (schemas !== cachedSchemas) {
    cachedSchemas = schemas
    cached = parse(schemas)
  }
  return cached
}

const subscribe = (listener: () => void) => {
  listeners.add(listener)
  const onStorage = (e: StorageEvent) => {
    if (e.key === STORAGE_KEY) listener()
  }
  window.addEventListener("storage", onStorage)
  return () => {
    listeners.delete(listener)
    window.removeEventListener("storage", onStorage)
  }
}

const saveSchemas = (schemaList: Schema[]) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(schemaList))
  } catch {
    return
  }
  listeners.forEach((listener) => listener())
}

export const addSchema = (schema: Schema) => {
  saveSchemas([schema, ...readSchemas()])
}

export type SchemaContent = Pick<Schema, "name" | "items">

export const lastUsedOf = (schema: Schema): string => {
  return schema.lastUsed ?? schema.date
}

export const updateSchemaLastUsed = (id: string) => {
  const today = todayIso()
  saveSchemas(readSchemas().map((schema) => (schema.id === id ? { ...schema, lastUsed: today } : schema)))
}

export const useSchemas = () => {
  return useSyncExternalStore(subscribe, readSchemas, () => EMPTY)
}
