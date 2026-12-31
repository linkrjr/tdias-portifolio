import { readFileSync } from 'node:fs'
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { App } from './App'
import { loadLanguage, setLanguage } from './i18n'
import { content as realContent } from './content'
import { visibleSections } from './sections'
import type { Content } from './types'

function renderApp(content: Content = realContent) {
  loadLanguage()
  return render(<App content={content} />)
}

beforeEach(() => {
  localStorage.clear()
  setLanguage('en')
})

describe('visibleSections (AC16)', () => {
  it('lists every section of the content in the fixed order', () => {
    expect(visibleSections(realContent)).toEqual(['about', 'experience', 'education', 'skills', 'contact'])
  })

  it('drops sections without content', () => {
    expect(visibleSections({ ...realContent, education: [] })).toEqual(['about', 'experience', 'skills', 'contact'])
    expect(visibleSections({ ...realContent, experience: [], skills: [] })).toEqual(['about', 'education', 'contact'])
    expect(visibleSections({ ...realContent, summary: {} })).not.toContain('about')
  })

  it('keeps Contact while any way of reaching the person exists', () => {
    const noContact = { ...realContent, contact: { email: '', linkedin: '' } }
    expect(visibleSections({ ...noContact, resume: {} })).not.toContain('contact')
    expect(visibleSections(noContact)).toContain('contact') // résumé download remains
  })
})

describe('skip link and landmarks (AC19)', () => {
  it('is the first focusable element and jumps to the main content', async () => {
    renderApp()
    await userEvent.tab()
    const skip = screen.getByRole('link', { name: 'Skip to content' })
    expect(skip).toHaveFocus()
    expect(skip).toHaveAttribute('href', '#main')
    expect(document.getElementById('main')).toBeInTheDocument()
  })

  it('has its label in the current language', () => {
    setLanguage('pt')
    renderApp()
    expect(screen.getByRole('link', { name: 'Ir para o conteúdo' })).toBeInTheDocument()
  })
})

describe('header (AC2)', () => {
  it('has a brand link to the top, the section links, the switcher and the theme toggle', () => {
    renderApp()
    const header = screen.getByRole('banner')
    expect(within(header).getByRole('link', { name: 'Tiago Dias, back to top' })).toHaveAttribute('href', '#top')
    const nav = within(header).getByRole('navigation', { name: 'Main navigation' })
    const links = within(nav).getAllByRole('link')
    expect(links.map((a) => a.getAttribute('href'))).toEqual([
      '#about',
      '#experience',
      '#education',
      '#skills',
      '#contact',
    ])
    expect(links.map((a) => a.textContent)).toEqual(['About', 'Experience', 'Education', 'Skills', 'Contact'])
    expect(within(header).getByRole('group', { name: 'Language' })).toBeInTheDocument()
    expect(within(header).getByRole('button', { name: 'Switch to dark theme' })).toBeInTheDocument()
    expect(document.getElementById('top')).toBeInTheDocument()
  })

  it('removes the nav link of a hidden section', () => {
    renderApp({ ...realContent, education: [] })
    const nav = screen.getByRole('navigation', { name: 'Main navigation' })
    expect(within(nav).queryByRole('link', { name: 'Education' })).not.toBeInTheDocument()
    expect(within(nav).getAllByRole('link')).toHaveLength(4)
  })

  it('translates the links', async () => {
    renderApp()
    await userEvent.click(screen.getByRole('button', { name: 'PT' }))
    const nav = screen.getByRole('navigation', { name: 'Navegação principal' })
    expect(within(nav).getAllByRole('link').map((a) => a.textContent)).toEqual([
      'Sobre',
      'Experiência',
      'Formação',
      'Competências',
      'Contato',
    ])
  })
})

describe('mobile menu (AC3)', () => {
  const menuButton = () => screen.getByRole('button', { name: /menu/i })

  it('starts closed and opens with the menu button', async () => {
    renderApp()
    expect(menuButton()).toHaveAttribute('aria-expanded', 'false')
    expect(menuButton()).toHaveAttribute('aria-controls', 'menu')
    expect(menuButton()).toHaveAccessibleName('Open menu')
    expect(document.getElementById('menu')).not.toBeVisible()

    await userEvent.click(menuButton())

    expect(menuButton()).toHaveAttribute('aria-expanded', 'true')
    expect(menuButton()).toHaveAccessibleName('Close menu')
    const menu = document.getElementById('menu')!
    expect(menu).toBeVisible()
    expect(within(menu).getAllByRole('link').map((a) => a.getAttribute('href'))).toEqual([
      '#about',
      '#experience',
      '#education',
      '#skills',
      '#contact',
    ])
  })

  it('closes when a link is chosen, keeping the link target so the page scrolls', async () => {
    renderApp()
    await userEvent.click(menuButton())
    const menu = document.getElementById('menu')!
    const link = within(menu).getByRole('link', { name: /Experience/ })
    expect(link).toHaveAttribute('href', '#experience')
    await userEvent.click(link)
    expect(menu).not.toBeVisible()
    expect(menuButton()).toHaveAttribute('aria-expanded', 'false')
  })

  it('closes on Escape and returns focus to the menu button', async () => {
    renderApp()
    await userEvent.click(menuButton())
    const menu = document.getElementById('menu')!
    within(menu).getAllByRole('link')[0].focus()

    await userEvent.keyboard('{Escape}')

    expect(menu).not.toBeVisible()
    expect(menuButton()).toHaveFocus()
    expect(menuButton()).toHaveAttribute('aria-expanded', 'false')
  })

  it('does nothing on Escape while closed', async () => {
    renderApp()
    screen.getByRole('button', { name: 'EN' }).focus()
    await userEvent.keyboard('{Escape}')
    expect(screen.getByRole('button', { name: 'EN' })).toHaveFocus()
  })

  it('closes when the scrim is clicked', async () => {
    const { container } = renderApp()
    await userEvent.click(menuButton())
    await userEvent.click(container.querySelector('.scrim')!)
    expect(menuButton()).toHaveAttribute('aria-expanded', 'false')
  })

  it('lists one link fewer when a section is hidden', async () => {
    renderApp({ ...realContent, education: [] })
    await userEvent.click(menuButton())
    expect(within(document.getElementById('menu')!).getAllByRole('link')).toHaveLength(4)
  })
})

describe('footer', () => {
  it('shows the copyright line with the name and the current year', () => {
    renderApp()
    const year = new Date().getFullYear()
    expect(screen.getByRole('contentinfo')).toHaveTextContent(`© ${year} Tiago Dias`)
  })
})

describe('motion preferences in the stylesheet (AC2, AC19)', () => {
  const css = readFileSync('src/styles.css', 'utf8')

  it('smooth-scrolls only when the visitor has no reduced-motion preference', () => {
    const block = /@media \(prefers-reduced-motion: no-preference\)\s*\{([^}]*\{[^}]*\}[^}]*)\}/.exec(css)
    expect(block?.[1]).toMatch(/html\s*\{\s*scroll-behavior:\s*smooth/)
    // no unconditional smooth scrolling
    expect(css.replace(block![0], '')).not.toMatch(/scroll-behavior:\s*smooth/)
  })

  it('switches animations and transitions off under reduced motion', () => {
    expect(css).toMatch(/@media \(prefers-reduced-motion: reduce\)[\s\S]*animation:\s*none\s*!important/)
    expect(css).toMatch(/transition:\s*none\s*!important/)
  })
})
