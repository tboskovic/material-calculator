import type { ComponentType } from "react"
import { NavLink } from "react-router"
import { cn } from "../../lib/utils"
import { useSettings } from "../../settings/SettingsContext"
import { CalculatorIcon, HomeIcon, PlusCircleIcon } from "../icons"

type Tab = {
  to: string
  label: string
  Icon: ComponentType<{ className?: string }>
}

export const MobileNav = () => {
  const { t } = useSettings()

  const tabs: Tab[] = [
    { to: "/", label: t.navHome, Icon: HomeIcon },
    { to: "/calculator", label: t.navCalc, Icon: CalculatorIcon },
    { to: "/new", label: t.navNew, Icon: PlusCircleIcon },
  ]

  return (
    <nav
      className="grid h-18 flex-none grid-cols-3 border-t border-border bg-surface px-2 pt-1 pb-2 md:hidden"
    >
      {tabs.map(({ to, label, Icon }) => (
        <NavLink
          key={to}
          to={to}
          end
          className={({ isActive }) =>
            cn(
              "flex flex-col items-center justify-center gap-0.5 text-xs font-semibold",
              isActive ? "text-accent-text" : "text-light",
            )
          }
        >
          <Icon className="size-6" />
          {label}
        </NavLink>
      ))}
    </nav>
  )
}
