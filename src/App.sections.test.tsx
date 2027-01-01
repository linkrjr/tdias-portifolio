import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { App } from './App'
import { loadLanguage, setLanguage } from './i18n'
import { content as realContent } from './content'
import type { Content } from './types'

function renderApp(content: Content = realContent) {
  loadLanguage()
  return render(<App content={content} />)
}

const section = (id: string) => document.getElementById(id)!

beforeEach(() => {
  localStorage.clear()
  setLanguage('en')
})

describe('page structure (AC1)', () => {
  it('has Hero, About, Experience, Education, Skills, Contact in order and no Projects', () => {
    renderApp()
    const ids = [...document.querySelectorAll('main > section')].map((s) => s.id)
    expect(ids).toEqual(['hero', 'about', 'experience', 'education', 'skills', 'contact'])
    expect(screen.queryByText(/projects/i)).not.toBeInTheDocument()
  })

  it('has one h1, an h2 per section and an h3 per item', () => {
    renderApp()
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1)
    expect(screen.getAllByRole('heading', { level: 2 }).map((h) => h.textContent)).toEqual([
      'About',
      'Experience',
      'Education',
      'Skills',
      'Let’s talk',
    ])
  })
})

describe('Hero (AC4, AC5)', () => {
  it('shows name, headline, location, TD avatar and the two buttons', () => {
    renderApp()
    const hero = within(section('hero'))
    expect(hero.getByRole('heading', { level: 1, name: 'Tiago Dias' })).toBeInTheDocument()
    expect(hero.getByText(/^Sales Specialist/)).toBeInTheDocument()
    expect(hero.getByText('São Paulo, São Paulo, Brazil')).toBeInTheDocument()
    expect(hero.getByRole('img', { name: 'Tiago Dias' })).toHaveTextContent('TD')
    expect(hero.getByRole('link', { name: 'Contact' })).toHaveAttribute('href', '#contact')
    const dl = hero.getByRole('link', { name: 'Download résumé' })
    expect(dl).toHaveAttribute('href', '/tiago-dias-resume.pdf')
    expect(dl).toHaveAttribute('download')
  })

  it('keeps the headline verbatim with the pipe spacing', () => {
    setLanguage('pt')
    renderApp()
    const headline = within(section('hero')).getByText(/^Especialista Comercial/)
    expect(headline.textContent).toBe(
      'Especialista Comercial\u00A0| B2B\u00A0| Vendas Consultivas\u00A0| Prospecção\u00A0| Negociação\u00A0| SAP\u00A0| Salesforce\u00A0| Food Service\u00A0| Horeca',
    )
  })

  it('shows the photo, with the name as alt text, instead of the initials when one is set', () => {
    renderApp({ ...realContent, photo: '/photo.jpg' })
    const img = within(section('hero')).getByRole('img', { name: 'Tiago Dias' })
    expect(img.tagName).toBe('IMG')
    expect(img).toHaveAttribute('src', '/photo.jpg')
    expect(within(section('hero')).queryByText('TD')).not.toBeInTheDocument()
  })

  it('hides the Contact button when the Contact section is not rendered', () => {
    renderApp({ ...realContent, contact: { email: '', linkedin: '' }, resume: {} })
    expect(within(section('hero')).queryByRole('link', { name: 'Contact' })).not.toBeInTheDocument()
  })
})

describe('About (AC6)', () => {
  it('shows the summary', () => {
    renderApp()
    expect(within(section('about')).getByText(/Sales professional with more than 17 years/)).toBeInTheDocument()
  })

  it('shows the Portuguese summary of the résumé', () => {
    setLanguage('pt')
    renderApp()
    expect(within(section('about')).getByText(/mais de 17 anos de experiência em vendas/)).toBeInTheDocument()
  })
})

describe('Experience (AC7)', () => {
  const items = () => section('experience').querySelectorAll('ol.tl > li')
  const roles = () => within(section('experience')).getAllByRole('heading', { level: 3 })

  it('lists the 7 roles newest first', () => {
    renderApp()
    expect(roles().map((h) => h.textContent)).toEqual([
      'Grupo 3corações',
      'TDO Assessoria Empresarial',
      'ADS Group',
      'Mimaki Brasil',
      'Seara Alimentos S/A (Marfrig Group)',
      'Sodexo do Brasil Serviço e Comércio',
      'Financeira Alfa',
    ])
  })

  it('sorts newest first even when the content file lists them otherwise', () => {
    renderApp({ ...realContent, experience: [...realContent.experience].reverse() })
    expect(roles()[0]).toHaveTextContent('Grupo 3corações')
    expect(roles()[6]).toHaveTextContent('Financeira Alfa')
  })

  it('shows company, title, dates, location and bullets for each role', () => {
    renderApp()
    const tdo = roles()[1].closest('li')!
    expect(tdo).toHaveTextContent('Sales Executive')
    expect(tdo).toHaveTextContent('Sep 2022 – May 2026')
    expect(tdo).toHaveTextContent('São Paulo, Brazil')
    expect(within(tdo).getAllByRole('listitem').map((l) => l.textContent)).toEqual([
      'Sales of tax services to companies.',
      'Prospecting of new customers.',
      'Development and execution of online marketing campaigns.',
    ])
  })

  it('shows "Present" for the current role and "Atual" in Portuguese', async () => {
    renderApp()
    const current = roles()[0].closest('li')!
    expect(current).toHaveTextContent('Aug 2026 – Present')
    expect(current).toHaveClass('cur')
    expect(roles()[1].closest('li')).not.toHaveClass('cur')
    await userEvent.click(screen.getByRole('button', { name: 'PT' }))
    expect(roles()[0].closest('li')).toHaveTextContent('ago 2026 – Atual')
  })

  it('shows every one of the 15 Financeira Alfa bullets', () => {
    renderApp()
    const alfa = roles()[6].closest('li')!
    expect(within(alfa).getAllByRole('listitem')).toHaveLength(15)
    expect(items()).toHaveLength(7)
  })

  it('renders a role with no bullets and no location without those fields', () => {
    const bare = { ...realContent.experience[1], bullets: undefined, location: undefined }
    renderApp({ ...realContent, experience: [bare] })
    const li = roles()[0].closest('li')!
    expect(within(li).queryByRole('list')).not.toBeInTheDocument()
    expect(li).not.toHaveTextContent('São Paulo')
    expect(li.querySelector('.rloc')).toBeNull()
  })

  it('marks fallback bullets with the language they are written in (AC15)', () => {
    const role = { ...realContent.experience[1], bullets: { pt: ['Só em português.'] } }
    renderApp({ ...realContent, experience: [role] })
    expect(screen.getByText('Só em português.').closest('ul')).toHaveAttribute('lang', 'pt-BR')
  })
})

describe('Education (AC8)', () => {
  it('lists the 5 entries newest first with institution, course and period', () => {
    renderApp()
    const rows = within(section('education'))
      .getAllByRole('listitem')
      .map((li) => li.textContent)
    expect(rows).toEqual([
      'Australian Pacific CollegeProject Management2020 – 2022',
      'Australian Pacific CollegeMarketing & Communication2018 – 2019',
      'ELSIS English Language SchoolsGeneral English2016 – 2017',
      'Uninove - Universidade Nove de JulhoBachelor’s Degree in Administration, Business AdministrationFeb 2010 – Dec 2013',
      'Colégio Rocha MarmoHigh School and Technical Education, Computer TechnicianJan 2001 – Dec 2003',
    ])
  })

  it('uses Portuguese month names in Portuguese', async () => {
    renderApp()
    await userEvent.click(screen.getByRole('button', { name: 'PT' }))
    expect(section('education')).toHaveTextContent('fev 2010 – dez 2013')
  })
})

describe('Skills (AC9)', () => {
  it('shows the grouped tags', () => {
    renderApp()
    const groups = within(section('skills')).getAllByRole('heading', { level: 3 })
    expect(groups.map((g) => g.textContent)).toEqual(['Core competencies', 'Tools', 'Sectors', 'Languages'])
    const tagsOf = (i: number) =>
      within(groups[i].parentElement!)
        .getAllByRole('listitem')
        .map((li) => li.textContent)
    expect(tagsOf(0)).toEqual([
      'Commercial proposals',
      'Account management',
      'Goal management',
      'B2B',
      'Consultative selling',
      'Prospecting',
      'Negotiation',
    ])
    expect(tagsOf(1)).toEqual(['SAP', 'Salesforce', 'Oracle'])
    expect(tagsOf(2)).toEqual(['Food Service', 'Horeca'])
    expect(tagsOf(3)).toEqual(['PortugueseNative', 'EnglishFull professional'])
  })
})

describe('Contact (AC10, AC11)', () => {
  it('shows the email, LinkedIn in a new tab and the download button, and no form', () => {
    const { container } = renderApp()
    const contact = within(section('contact'))
    expect(contact.getByRole('link', { name: 'ti_oliveira@hotmail.com' })).toHaveAttribute(
      'href',
      'mailto:ti_oliveira@hotmail.com',
    )
    const li = contact.getByRole('link', { name: /www\.linkedin\.com\/in\/tiagodiaso/ })
    expect(li).toHaveAttribute('href', 'https://www.linkedin.com/in/tiagodiaso')
    expect(li).toHaveAttribute('target', '_blank')
    expect(li).toHaveAttribute('rel', 'noopener noreferrer')
    expect(li).toHaveTextContent('(opens in a new tab)')
    expect(contact.getByRole('link', { name: 'Download résumé' })).toHaveAttribute('href', '/tiago-dias-resume.pdf')
    expect(container.querySelector('form, input, textarea')).toBeNull()
  })

  it('downloads the résumé PDF in both languages', async () => {
    setLanguage('pt')
    renderApp()
    expect(within(section('contact')).getByRole('link', { name: 'Baixar currículo' })).toHaveAttribute(
      'href',
      '/tiago-dias-resume.pdf',
    )
    await userEvent.click(screen.getByRole('button', { name: 'EN' }))
    expect(within(section('contact')).getByRole('link', { name: 'Download résumé' })).toHaveAttribute(
      'href',
      '/tiago-dias-resume.pdf',
    )
  })

  it('uses the English résumé file in English when there is one', () => {
    renderApp({ ...realContent, resume: { pt: '/cv.pdf', en: '/resume.pdf' } })
    expect(within(section('contact')).getByRole('link', { name: 'Download résumé' })).toHaveAttribute(
      'href',
      '/resume.pdf',
    )
  })
})

describe('missing content (AC16)', () => {
  it('does not render an empty section and removes its nav link', () => {
    renderApp({ ...realContent, education: [] })
    expect(document.getElementById('education')).toBeNull()
    expect(screen.queryByRole('heading', { name: 'Education' })).not.toBeInTheDocument()
    expect(screen.queryByRole('link', { name: 'Education' })).not.toBeInTheDocument()
    expect(document.querySelectorAll('main > section')).toHaveLength(5)
  })

  it('hides each of the other empty sections too', () => {
    renderApp({ ...realContent, experience: [], skills: [], summary: {} })
    for (const id of ['about', 'experience', 'skills']) expect(document.getElementById(id)).toBeNull()
    expect(document.getElementById('contact')).not.toBeNull()
  })

  it('shows no download button anywhere without a résumé file', () => {
    renderApp({ ...realContent, resume: {} })
    expect(screen.queryByRole('link', { name: 'Download résumé' })).not.toBeInTheDocument()
    expect(within(section('contact')).getByRole('link', { name: 'ti_oliveira@hotmail.com' })).toBeInTheDocument()
  })

  it('omits the LinkedIn link when there is none', () => {
    renderApp({ ...realContent, contact: { ...realContent.contact, linkedin: '' } })
    expect(screen.queryByText(/linkedin/i)).not.toBeInTheDocument()
  })

  it('omits the email when there is none', () => {
    renderApp({ ...realContent, contact: { ...realContent.contact, email: '' } })
    expect(document.querySelector('a[href^="mailto:"]')).toBeNull()
  })

  it('hides Contact entirely with no email, LinkedIn or résumé', () => {
    renderApp({ ...realContent, contact: { email: '', linkedin: '' }, resume: {} })
    expect(document.getElementById('contact')).toBeNull()
    expect(screen.queryByRole('link', { name: 'Contact' })).not.toBeInTheDocument()
  })

  it('omits an empty skill group', () => {
    const skills = [...realContent.skills.slice(0, 1), { ...realContent.skills[1], tags: [] }]
    renderApp({ ...realContent, skills })
    expect(within(section('skills')).getAllByRole('heading', { level: 3 })).toHaveLength(1)
  })
})
