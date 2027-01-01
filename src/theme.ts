import { useSyncExternalStore } from 'react'

export type Theme = 'light' | 'dark'

export const THEME_STORAGE_KEY = 'tdias.theme'
const DARK_QUERY = '(prefers-color-scheme: dark)'

const isTheme = (v: unknown): v is Theme => v === 'light' || v === 'dark'

/** A stored choice wins over the OS setting. */
export function resolveTheme(stored: string | null, osPrefersDark: boolean): Theme {
  if (isTheme(stored)) return stored
  return osPrefersDark ? 'dark' : 'light'
}

function readStored(): Theme | null {
  try {
    const v = localStorage.getItem(THEME_STORAGE_KEY)
    return isTheme(v) ? v : null
  } catch {
    return null
  }
}

const osPrefersDark = () => globalThis.matchMedia?.(DARK_QUERY).matches ?? false

let stored: Theme | null = typeof window === 'undefined' ? null : readStored()
const listeners = new Set<() => void>()
const notify = () => listeners.forEach((l) => l())

function applyAttribute() {
  const root = document.documentElement
  if (stored) root.setAttribute('data-theme', stored)
  else root.removeAttribute('data-theme')
}

/** Re-reads the stored choice (app start, tests). The inline head script already did this before paint. */
export function loadTheme() {
  stored = readStored()
  applyAttribute()
  notify()
}

export const getTheme = (): Theme => resolveTheme(stored, osPrefersDark())

export function toggleTheme() {
  stored = getTheme() === 'dark' ? 'light' : 'dark'
  try {
    localStorage.setItem(THEME_STORAGE_KEY, stored)
  } catch {
    /* private mode: the choice just is not remembered */
  }
  // colour cross-fade only after the first toggle so first paint can never flash
  document.documentElement.classList.add('theme-anim')
  applyAttribute()
  notify()
}

function subscribe(listener: () => void) {
  listeners.add(listener)
  const mql = globalThis.matchMedia?.(DARK_QUERY)
  mql?.addEventListener('change', listener)
  return () => {
    listeners.delete(listener)
    mql?.removeEventListener('change', listener)
  }
}

/** Resolved theme. Server and hydration pass render "light". */
export const useTheme = (): Theme => useSyncExternalStore(subscribe, getTheme, () => 'light')
