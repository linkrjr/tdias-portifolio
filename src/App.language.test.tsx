import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { App } from './App'
import { LANG_STORAGE_KEY, loadLanguage } from './i18n'
import { content as realContent } from './content'
import type { Content } from './types'

function setBrowserLanguage(language: string) {
  vi.spyOn(window.navigator, 'language', 'get').mockReturnValue(language)
}

function renderApp(content: Content = realContent) {
  loadLanguage()
  return render(<App content={content} />)
}

const description = () => document.head.querySelector('meta[name="description"]')?.getAttribute('content')

beforeEach(() => {
  localStorage.clear()
  document.head.innerHTML = '<meta name="description" content="static">'
  document.documentElement.lang = 'pt-BR'
})
afterEach(() => vi.restoreAllMocks())

describe('first visit language (AC12)', () => {
  it('shows English to a browser whose language starts with en', () => {
    setBrowserLanguage('en-GB')
    renderApp()
    expect(screen.getByRole('button', { name: 'EN' })).toHaveAttribute('aria-pressed', 'true')
    expect(document.documentElement.lang).toBe('en')
    expect(screen.getByText(/Sales professional with more than 17 years/)).toBeInTheDocument()
  })

  it('shows Portuguese to any other browser language', () => {
    setBrowserLanguage('de-DE')
    renderApp()
    expect(screen.getByRole('button', { name: 'PT' })).toHaveAttribute('aria-pressed', 'true')
    expect(document.documentElement.lang).toBe('pt-BR')
    expect(screen.getByText(/Profissional da Área Comercial de Vendas/)).toBeInTheDocument()
  })
})

describe('language switcher (AC13)', () => {
  it('shows PT | EN with the current language marked', () => {
    setBrowserLanguage('pt-BR')
    renderApp()
    const group = screen.getByRole('group', { name: 'Idioma' })
    expect(group).toHaveTextContent('PTEN')
    expect(screen.getByRole('button', { name: 'PT' })).toHaveAttribute('aria-pressed', 'true')
    expect(screen.getByRole('button', { name: 'EN' })).toHaveAttribute('aria-pressed', 'false')
  })

  it('changes text, html lang, title and meta description at once without touching the URL', async () => {
    setBrowserLanguage('pt-BR')
    const before = window.location.href
    renderApp()
    expect(document.title).toBe('Tiago Dias | Especialista Comercial B2B')
    expect(description()).toMatch(/^Tiago Dias, especialista comercial/)

    await userEvent.click(screen.getByRole('button', { name: 'EN' }))

    expect(screen.getByText(/Sales professional with more than 17 years/)).toBeInTheDocument()
    expect(screen.queryByText(/Profissional da Área Comercial/)).not.toBeInTheDocument()
    expect(document.documentElement.lang).toBe('en')
    expect(document.title).toBe('Tiago Dias | B2B Sales Specialist')
    expect(description()).toMatch(/^Tiago Dias, sales specialist/)
    expect(window.location.href).toBe(before)
  })

  it('remembers the choice and lets it override the browser language on later visits', async () => {
    setBrowserLanguage('pt-BR')
    const first = renderApp()
    await userEvent.click(screen.getByRole('button', { name: 'EN' }))
    expect(localStorage.getItem(LANG_STORAGE_KEY)).toBe('en')
    first.unmount()

    // later visit, same browser language
    renderApp()
    expect(screen.getByRole('button', { name: 'EN' })).toHaveAttribute('aria-pressed', 'true')
    expect(document.documentElement.lang).toBe('en')
  })

  it('keeps a stored Portuguese choice on an English browser', () => {
    localStorage.setItem(LANG_STORAGE_KEY, 'pt')
    setBrowserLanguage('en-US')
    renderApp()
    expect(screen.getByRole('button', { name: 'PT' })).toHaveAttribute('aria-pressed', 'true')
    expect(document.title).toBe('Tiago Dias | Especialista Comercial B2B')
  })
})

describe('fallback (AC15)', () => {
  it('shows the Portuguese text, marked lang=pt-BR, when the English one is missing', async () => {
    setBrowserLanguage('en-US')
    const content: Content = {
      ...realContent,
      summary: { pt: 'Só em português.' },
      seo: { ...realContent.seo, description: { pt: 'Descrição só em português.' } },
    }
    renderApp(content)
    const summary = screen.getByText('Só em português.')
    expect(summary).toHaveAttribute('lang', 'pt-BR')
    expect(description()).toBe('Descrição só em português.')
    // text that does exist in English carries no lang override
    expect(screen.getByText(/Sales Specialist/)).not.toHaveAttribute('lang')
  })

  it('shows the English text when the Portuguese one is missing', () => {
    setBrowserLanguage('pt-BR')
    renderApp({ ...realContent, summary: { en: 'Only English.' } })
    expect(screen.getByText('Only English.')).toHaveAttribute('lang', 'en')
  })
})
