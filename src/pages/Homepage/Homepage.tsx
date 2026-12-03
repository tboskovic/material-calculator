import { useMemo } from "react"
import { lastUsedOf, useSchemas } from "../../lib/schemas"
import { EmptyState } from "./components/EmptyState"
import { SchemaList } from "./components/SchemaList"

export const Homepage = () => {
  const schemas = useSchemas()
  const sorted = useMemo(() => [...schemas].sort((a, b) => lastUsedOf(b).localeCompare(lastUsedOf(a))), [schemas])

  if (!sorted.length) return <EmptyState />

  return <SchemaList schemas={sorted} />
}
