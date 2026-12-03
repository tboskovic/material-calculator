import { useNavigate } from "react-router"
import { PlusIcon } from "../../../components/icons"
import { Button } from "../../../components/ui/Button"
import { Card } from "../../../components/ui/Card"
import { useSettings } from "../../../settings/SettingsContext"

export const NoSchemas = () => {
  const { t } = useSettings()
  const navigate = useNavigate()

  return (
    <Card className="flex flex-col items-start gap-3">
      <p className="font-display text-lg font-semibold">{t.noSchemasTitle}</p>
      <p className="text-[15px] leading-normal text-light">{t.noSchemasBody}</p>
      <Button onClick={() => navigate("/new")} className="mt-1">
        <PlusIcon className="size-4.5" />
        {t.emptyCta}
      </Button>
    </Card>
  )
}
