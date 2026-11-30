import { useSyncExternalStore } from "react"

export function useMediaQuery(query: string, serverFallback = false): boolean {
  return useSyncExternalStore(
    (onStoreChange) => {
      if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
        return () => {}
      }
      const mediaQueryList = window.matchMedia(query)
      mediaQueryList.addEventListener("change", onStoreChange)
      return () => mediaQueryList.removeEventListener("change", onStoreChange)
    },
    () => {
      if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
        return serverFallback
      }
      return window.matchMedia(query).matches
    },
    () => serverFallback
  )
}

export function usePrefersReducedMotion(): boolean {
  return useMediaQuery("(prefers-reduced-motion: reduce)", false)
}

export function useHasFinePointer(): boolean {
  return useMediaQuery("(hover: hover) and (pointer: fine)", true)
}
