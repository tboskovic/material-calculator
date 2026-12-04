import { Link, NavLink, useNavigate } from "react-router"
import { LANGS } from "../../i18n/strings"
import { cn } from "../../lib/utils"
import { useSettings } from "../../settings/SettingsContext"
import { useInstallPrompt } from "../../lib/install"
import { DownloadIcon, LogoIcon, MoonIcon, PlusIcon, SunIcon } from "../icons"
import { Button } from "../ui/Button"

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  cn(
    "flex h-10 items-center rounded-[10px] px-3.5 font-semibold transition-colors",
    isActive ? "bg-surface-2 text-text" : "text-light hover:text-text",
  )

export const Header = () => {
  const { t, lang, setLang, theme, toggleTheme } = useSettings()
  const navigate = useNavigate()
  const { canInstall, install } = useInstallPrompt()

  return (
    <header className="flex h-15 flex-none items-center gap-5 border-b border-border bg-surface px-4 md:h-17 md:px-8">
      <Link to="/" className="flex h-11 items-center text-accent-text">
        <LogoIcon />
      </Link>

      <nav className="hidden gap-1 md:flex">
        <NavLink to="/" end className={navLinkClass}>
          {t.navHome}
        </NavLink>
        <NavLink to="/calculator" className={navLinkClass}>
          {t.navCalc}
        </NavLink>
      </nav>

      <div className="flex-1" />

      <div role="group" className="flex rounded-[10px] bg-surface-2 p-0.75">
        {LANGS.map((l) => (
          <button
            key={l}
            type="button"
            onClick={() => setLang(l)}
            className={cn(
              "h-8.5 min-w-10 cursor-pointer rounded-lg px-2.5 text-[13px] font-semibold uppercase transition-colors",
              lang === l ? "bg-surface text-text shadow-seg" : "text-light hover:text-text",
            )}
          >
            {l}
          </button>
        ))}
      </div>

      {canInstall && (
        <Button
          variant="ghost"
          onClick={install}
          aria-label={t.installApp}
          className="-mx-2.5 size-11 gap-1.5 px-0 text-accent-text hover:bg-surface-2 md:mx-0 md:w-auto md:px-3"
        >
          <DownloadIcon className="size-5" />
          <span className="hidden md:inline">{t.installApp}</span>
        </Button>
      )}

      <Button
        variant="ghost"
        onClick={toggleTheme}
        className="-mx-2.5 size-11 px-0 text-text hover:bg-surface-2 md:mx-0"
      >
        {theme === "dark" ? <SunIcon /> : <MoonIcon />}
      </Button>

      <Button onClick={() => navigate("/new")} className="hidden md:inline-flex">
        <PlusIcon className="size-4.5" />
        {t.newSchema}
      </Button>
    </header>
  )
}
