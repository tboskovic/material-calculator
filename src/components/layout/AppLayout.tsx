import { Outlet } from "react-router"
import { Header } from "./Header"
import { MobileNav } from "./MobileNav"

export const AppLayout = () => {
  return (
    <div className="flex h-dvh flex-col overflow-hidden">
      <Header />
      <main className="flex-1 overflow-y-auto px-4 pt-5 pb-7 md:px-8 md:pt-10 md:pb-12">
        <div className="mx-auto flex min-h-full max-w-280 flex-col">
          <Outlet />
        </div>
      </main>
      <MobileNav />
    </div>
  )
}
