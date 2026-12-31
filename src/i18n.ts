import { useSyncExternalStore } from 'react'
import type { Lang, Localized, Text } from './types'

export const LANG_STORAGE_KEY = 'tdias.lang'

const isLang = (v: unknown): v is Lang => v === 'pt' || v === 'en'

/** "en*" gives English, anything else Portuguese. A stored choice wins. */
export function detectLanguage(browserLanguage: string | undefined, stored: string | null): Lang {
  if (isLang(stored)) return stored
  return browserLanguage?.toLowerCase().startsWith('en') ? 'en' : 'pt'
}

function readStored(): string | null {
  try {
    return localStorage.getItem(LANG_STORAGE_KEY)
  } catch {
    return null
  }
}

export function resolveInitialLanguage(browserLanguage = globalThis.navigator?.language): Lang {
  return detectLanguage(browserLanguage, readStored())
}

export const htmlLang = (lang: Lang) => (lang === 'pt' ? 'pt-BR' : 'en')

export interface Picked<T> {
  value: T
  /** Language the value is actually written in. */
  lang: Lang
  /** True when the current language had no value and the other one was used. */
  fallback: boolean
}

const isMissing = (v: unknown) => v === undefined || v === '' || (Array.isArray(v) && v.length === 0)

/** Picks the value for `lang`, falling back to the other language (AC15). */
export function pick<T = string>(
  value: Text | Localized<T> | undefined,
  lang: Lang,
): Picked<T> | undefined {
  if (value === undefined) return undefined
  if (typeof value === 'string') {
    return value === '' ? undefined : { value: value as T, lang, fallback: false }
  }
  const own = (value as Localized<T>)[lang]
  if (!isMissing(own)) return { value: own as T, lang, fallback: false }
  const other: Lang = lang === 'pt' ? 'en' : 'pt'
  const alt = (value as Localized<T>)[other]
  if (!isMissing(alt)) return { value: alt as T, lang: other, fallback: true }
  return undefined
}

// ---- store -------------------------------------------------------------

let current: Lang = typeof window === 'undefined' ? 'pt' : resolveInitialLanguage()
const listeners = new Set<() => void>()

export const getLanguage = () => current

/** Re-reads the stored choice and the browser language (app start, tests). */
export function loadLanguage() {
  setCurrent(resolveInitialLanguage())
}

function setCurrent(lang: Lang) {
  if (lang === current) return
  current = lang
  listeners.forEach((l) => l())
}

export function setLanguage(lang: Lang) {
  try {
    localStorage.setItem(LANG_STORAGE_KEY, lang)
  } catch {
    /* private mode: the choice just is not remembered */
  }
  setCurrent(lang)
}

const subscribe = (l: () => void) => {
  listeners.add(l)
  return () => listeners.delete(l)
}

/** The server (prerender) and the first hydration pass always use Portuguese. */
export const useLanguage = (): Lang => useSyncExternalStore(subscribe, getLanguage, () => 'pt')

export interface I18n {
  lang: Lang
  /** Text for the current language with fallback; `undefined` when missing in both. */
  pick: <T = string>(value: Text | Localized<T> | undefined) => Picked<T> | undefined
  /** Plain string version of `pick` (empty string when missing). */
  t: (value: Text | undefined) => string
}

export function useI18n(): I18n {
  const lang = useLanguage()
  return {
    lang,
    pick: (value) => pick(value, lang),
    t: (value) => pick(value, lang)?.value ?? '',
  }
}
