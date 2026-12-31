import { render } from '@testing-library/react'
import { App } from './App'
import { content as realContent } from './content'
import { loadLanguage, setLanguage } from './i18n'
import type { Content } from './types'

// Skipped: values that are never shown as text (paths, empty switches).
const NOT_TEXT = new Set(['photo', 'siteUrl', 'analyticsToken', 'image', 'favicon', 'resume'])

/** Replaces every text of the content file by a unique sentinel built from its path. */
function sentinelize(node: unknown, path: string): unknown {
  if (typeof node === 'string') return node === '' ? node : `§${path}§`
  if (Array.isArray(node)) return node.map((n, i) => sentinelize(n, `${path}[${i}]`))
  if (node && typeof node === 'object')
    return Object.fromEntries(
      Object.entries(node).map(([k, v]) => [k, NOT_TEXT.has(k) ? v : sentinelize(v, `${path}.${k}`)]),
    )
  return node
}

describe('all site text comes from the content file (AC23)', () => {
  const sentinel = sentinelize(realContent, '') as Content
  // the footer template keeps its placeholders so the year and name still resolve
  sentinel.labels.footer = '§footer§ {year} {name}'

  beforeEach(() => {
    localStorage.clear()
    setLanguage('pt')
    loadLanguage()
  })

  it.each(['pt', 'en'] as const)('shows only content-file text in %s (visible text, labels and title)', (lang) => {
    setLanguage(lang)
    render(<App content={sentinel} />)

    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT)
    const foreign: string[] = []
    for (let n = walker.nextNode(); n; n = walker.nextNode()) {
      const text = n.textContent ?? ''
      // numbers and dashes of formatted dates are the only generated text
      if (/^[\s\d–]*$/.test(text)) continue
      if (!text.includes('§')) foreign.push(text)
    }
    expect(foreign).toEqual([])

    const attrs = [...document.body.querySelectorAll('[aria-label], [alt]')].flatMap((el) => [
      el.getAttribute('aria-label'),
      el.getAttribute('alt'),
    ])
    expect(attrs.filter((a) => a && !a.includes('§'))).toEqual([])
    expect(document.title).toContain('§')
  })
})
