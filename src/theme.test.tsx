import { readFileSync } from 'node:fs'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { App } from './App'
import { loadLanguage, setLanguage } from './i18n'
import { THEME_STORAGE_KEY, loadTheme, resolveTheme } from './theme'

function mockOsTheme(dark: boolean) {
  window.matchMedia = vi.fn().mockImplementation((query: string) => ({
    matches: query.includes('dark') ? dark : !dark,
    media: query,
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
  })) as unknown as typeof window.matchMedia
}

function renderApp() {
  loadTheme()
  loadLanguage()
  return render(<App />)
}

beforeEach(() => {
  localStorage.clear()
  document.documentElement.removeAttribute('data-theme')
  document.documentElement.className = ''
  setLanguage('en')
})

describe('resolveTheme (AC17)', () => {
  it('follows the OS when nothing is stored', () => {
    expect(resolveTheme(null, true)).toBe('dark')
    expect(resolveTheme(null, false)).toBe('light')
  })

  it('lets the stored choice win over the OS', () => {
    expect(resolveTheme('light', true)).toBe('light')
    expect(resolveTheme('dark', false)).toBe('dark')
  })

  it('ignores a stored value that is not a theme', () => {
    expect(resolveTheme('blue', true)).toBe('dark')
  })
})

describe('theme toggle (AC17)', () => {
  it('on a first visit follows the OS and labels the action it will do', () => {
    mockOsTheme(true)
    renderApp()
    expect(screen.getByRole('button', { name: 'Switch to light theme' })).toBeInTheDocument()
    // the OS drives the theme through CSS, so no explicit choice is written
    expect(document.documentElement).not.toHaveAttribute('data-theme')
  })

  it('switches the theme, writes data-theme and remembers the choice', async () => {
    mockOsTheme(false)
    renderApp()
    await userEvent.click(screen.getByRole('button', { name: 'Switch to dark theme' }))
    expect(document.documentElement).toHaveAttribute('data-theme', 'dark')
    expect(localStorage.getItem(THEME_STORAGE_KEY)).toBe('dark')
    expect(screen.getByRole('button', { name: 'Switch to light theme' })).toBeInTheDocument()

    await userEvent.click(screen.getByRole('button', { name: 'Switch to light theme' }))
    expect(document.documentElement).toHaveAttribute('data-theme', 'light')
    expect(localStorage.getItem(THEME_STORAGE_KEY)).toBe('light')
  })

  it('lets a stored choice override the OS on a later visit', () => {
    localStorage.setItem(THEME_STORAGE_KEY, 'light')
    mockOsTheme(true)
    renderApp()
    expect(document.documentElement).toHaveAttribute('data-theme', 'light')
    expect(screen.getByRole('button', { name: 'Switch to dark theme' })).toBeInTheDocument()
  })

  it('takes the label text from the content file in the current language', async () => {
    mockOsTheme(false)
    renderApp()
    await userEvent.click(screen.getByRole('button', { name: 'PT' }))
    expect(screen.getByRole('button', { name: 'Mudar para o tema escuro' })).toBeInTheDocument()
  })

  it('animates colour changes only after the first toggle', async () => {
    mockOsTheme(false)
    renderApp()
    expect(document.documentElement).not.toHaveClass('theme-anim')
    await userEvent.click(screen.getByRole('button', { name: 'Switch to dark theme' }))
    expect(document.documentElement).toHaveClass('theme-anim')
  })
})

describe('no flash of the wrong theme (AC17)', () => {
  const html = readFileSync('index.html', 'utf8')
  const inline = /<script>([\s\S]*?)<\/script>/.exec(html)?.[1]

  it('ships an inline script in the head, before the app script', () => {
    expect(inline).toBeDefined()
    expect(html.indexOf('<script>')).toBeLessThan(html.indexOf('type="module"'))
    expect(html.indexOf('<script>')).toBeLessThan(html.indexOf('</head>'))
  })

  it('applies a stored theme and the js class before first paint', () => {
    localStorage.setItem(THEME_STORAGE_KEY, 'dark')
    new Function(inline!)()
    expect(document.documentElement).toHaveAttribute('data-theme', 'dark')
    expect(document.documentElement).toHaveClass('js')
  })

  it('leaves the theme to the OS when nothing is stored', () => {
    new Function(inline!)()
    expect(document.documentElement).not.toHaveAttribute('data-theme')
    expect(document.documentElement).toHaveClass('js')
  })

  it('ignores a corrupt stored value', () => {
    localStorage.setItem(THEME_STORAGE_KEY, 'purple')
    new Function(inline!)()
    expect(document.documentElement).not.toHaveAttribute('data-theme')
  })
})
