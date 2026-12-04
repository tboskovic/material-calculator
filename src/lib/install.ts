import { useSyncExternalStore } from "react"

type BeforeInstallPromptEvent = Event & {
  prompt: () => Promise<void>
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>
}

let deferredPrompt: BeforeInstallPromptEvent | null = null
const listeners = new Set<() => void>()

const notify = () => listeners.forEach((listener) => listener())

window.addEventListener("beforeinstallprompt", (e) => {
  e.preventDefault()
  deferredPrompt = e as BeforeInstallPromptEvent
  notify()
})

window.addEventListener("appinstalled", () => {
  deferredPrompt = null
  notify()
})

const subscribe = (listener: () => void) => {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

const isStandalone = (): boolean => {
  return window.matchMedia("(display-mode: standalone)").matches
}

export const useInstallPrompt = () => {
  const prompt = useSyncExternalStore(subscribe, () => deferredPrompt)

  const install = async () => {
    if (!deferredPrompt) return
    const event = deferredPrompt
    deferredPrompt = null
    notify()
    await event.prompt()
  }

  return { canInstall: prompt !== null && !isStandalone(), install }
}
