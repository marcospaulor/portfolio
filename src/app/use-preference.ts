import { useSyncExternalStore } from 'react'

function subscribe(refresh: () => void) {
  window.addEventListener('storage', refresh)
  window.addEventListener('preferencechange', refresh)
  return () => {
    window.removeEventListener('storage', refresh)
    window.removeEventListener('preferencechange', refresh)
  }
}

export function usePreference<T extends string>(
  key: string,
  fallback: T,
  alternative: T,
) {
  const value = useSyncExternalStore(
    subscribe,
    () => (localStorage.getItem(key) === alternative ? alternative : fallback),
    () => fallback,
  )

  function save(next: T) {
    localStorage.setItem(key, next)
    window.dispatchEvent(new Event('preferencechange'))
  }

  return [value, save] as const
}
