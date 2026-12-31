// @vitest-environment node
import { readFileSync } from 'node:fs'

const css = readFileSync('src/styles.css', 'utf8')

function tokens(selector: string): Record<string, string> {
  const block = css.slice(css.indexOf(selector))
  const body = block.slice(block.indexOf('{') + 1, block.indexOf('}'))
  return Object.fromEntries([...body.matchAll(/--([\w-]+):\s*(#[0-9a-f]{6})/gi)].map((m) => [m[1], m[2]]))
}

const lum = (hex: string) => {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((c) =>
    c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4,
  )
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}
const ratio = (a: string, b: string) => {
  const [hi, lo] = [lum(a), lum(b)].sort((x, y) => y - x)
  return (hi + 0.05) / (lo + 0.05)
}

// [foreground, background, minimum ratio] — text needs 4.5, controls and focus rings 3 (WCAG AA)
const pairs: [string, string, number][] = [
  ['ink', 'bg', 4.5],
  ['ink-2', 'bg', 4.5],
  ['muted', 'bg', 4.5],
  ['muted', 'surface', 4.5],
  ['muted', 'surface-2', 4.5],
  ['accent', 'bg', 4.5],
  ['accent', 'surface', 4.5],
  ['accent', 'surface-2', 4.5],
  ['on-accent', 'accent', 4.5],
  ['on-signal', 'signal', 4.5],
  ['signal', 'bg', 4.5],
  ['signal', 'surface-2', 3],
  ['av-shadow', 'bg', 3],
  ['av-fg', 'av-bg', 4.5],
  ['inv-ink', 'inv-bg', 4.5],
  ['inv-muted', 'inv-bg', 4.5],
  ['inv-under', 'inv-bg', 3],
  ['inv-focus', 'inv-bg', 3],
  ['control', 'bg', 3],
  ['control', 'surface-2', 3],
  ['focus', 'bg', 3],
  ['focus', 'surface-2', 3],
]

describe.each([
  ['light', tokens(":root,\n[data-theme='light']")],
  ['dark', tokens("[data-theme='dark']")],
])('WCAG AA contrast, %s theme (AC19)', (_name, t) => {
  it.each(pairs)('%s on %s is at least %s:1', (fg, bg, min) => {
    expect(t[fg], `token ${fg}`).toBeDefined()
    expect(t[bg], `token ${bg}`).toBeDefined()
    expect(ratio(t[fg], t[bg])).toBeGreaterThanOrEqual(min)
  })
})

describe('OS dark fallback', () => {
  it('uses the same dark tokens when no theme is chosen', () => {
    const osDark = tokens(':root:not([data-theme])')
    const dark = tokens("[data-theme='dark']")
    for (const k of Object.keys(dark)) expect(osDark[k]).toBe(dark[k])
  })
})
