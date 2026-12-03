import { AppRouter } from "./router"
import { SettingsProvider } from "./settings/SettingsProvider"

function App() {
  return (
    <SettingsProvider>
      <AppRouter />
    </SettingsProvider>
  )
}

export default App
