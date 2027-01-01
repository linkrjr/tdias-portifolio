import { existsSync } from 'node:fs'
import { content } from './content'
import type { Text, Localized } from './types'

const pt = (t: Text | undefined) => (typeof t === 'string' ? t : t?.pt)
const en = (t: Text | undefined) => (typeof t === 'string' ? t : t?.en)

describe('content file matches the résumé', () => {
  it('has the person and contact data', () => {
    expect(content.name).toBe('Tiago Dias')
    expect(content.initials).toBe('TD')
    expect(content.contact.email).toBe('ti_oliveira@hotmail.com')
    expect(content.contact.linkedin).toBe('www.linkedin.com/in/tiagodiaso')
    expect(pt(content.location)).toBe('São Paulo, São Paulo, Brasil')
  })

  it('keeps the headline with non-breaking spaces before the pipes', () => {
    expect(pt(content.headline)).toBe(
      'Especialista Comercial\u00A0| B2B\u00A0| Vendas Consultivas\u00A0| Prospecção\u00A0| Negociação\u00A0| SAP\u00A0| Salesforce\u00A0| Food Service\u00A0| Horeca',
    )
  })

  it('has the 7 roles, newest first, with the right bullet counts', () => {
    const rows = content.experience.map((r) => [
      pt(r.company),
      pt(r.title),
      r.start.year,
      r.end?.year,
      r.bullets?.pt?.length,
    ])
    expect(rows).toEqual([
      ['Grupo 3corações', 'Consultor de vendas', 2026, undefined, 5],
      ['TDO Assessoria Empresarial', 'Executivo de vendas', 2022, 2026, 3],
      ['ADS Group', 'Executivo de vendas', 2016, 2022, 2],
      ['Mimaki Brasil', 'Analista Regional Comercial', 2014, 2016, 4],
      ['Seara Alimentos S/A (Marfrig Group)', 'Vendedor Externo', 2012, 2012, 3],
      ['Sodexo do Brasil Serviço e Comércio', 'Estagiário de vendas', 2009, 2011, 3],
      ['Financeira Alfa', 'Estagiário de Administração', 2006, 2008, 15],
    ])
  })

  it('has start months and the current role has no end date', () => {
    expect(content.experience[0].start).toEqual({ year: 2026, month: 8 })
    expect(content.experience[0].end).toBeUndefined()
    expect(content.experience[1].end).toEqual({ year: 2026, month: 5 })
    expect(content.experience[2].location).toEqual({
      pt: 'Sydney, Nova Gales do Sul, Austrália',
      en: 'Sydney, New South Wales, Australia',
    })
  })

  it('has the 5 education entries, newest first', () => {
    const rows = content.education.map((e) => [pt(e.institution), e.start.year, e.end?.year])
    expect(rows).toEqual([
      ['Australian Pacific College', 2020, 2022],
      ['Australian Pacific College', 2018, 2019],
      ['ELSIS English Language Schools', 2016, 2017],
      ['Uninove - Universidade Nove de Julho', 2010, 2013],
      ['Colégio Rocha Marmo', 2001, 2003],
    ])
    expect(content.education[3].start.month).toBe(2)
    expect(content.education[3].end?.month).toBe(12)
  })

  it('has the skill groups of the spec', () => {
    const groups = content.skills.map((g) => [en(g.label), g.tags.map((t) => en(t.label))])
    expect(groups).toEqual([
      [
        'Core competencies',
        [
          'Commercial proposals',
          'Account management',
          'Goal management',
          'B2B',
          'Consultative selling',
          'Prospecting',
          'Negotiation',
        ],
      ],
      ['Tools', ['SAP', 'Salesforce', 'Oracle']],
      ['Sectors', ['Food Service', 'Horeca']],
      ['Languages', ['Portuguese', 'English']],
    ])
    const levels = content.skills[3].tags.map((t) => [pt(t.level), en(t.level)])
    expect(levels).toEqual([
      ['Nativo', 'Native'],
      ['Full Professional', 'Full professional'],
    ])
  })

  it('corrects the obvious typos of the PDF in Portuguese', () => {
    const all = JSON.stringify(content)
    expect(all).not.toContain('Gerencimento')
    expect(all).not.toContain('Market Share.Já')
    expect(all).not.toContain('SellIn')
    expect(pt(content.summary)).toContain('Market Share. Já efetuei')
  })
})

describe('bilingual completeness (AC14)', () => {
  const missing: string[] = []
  const walk = (node: unknown, path: string) => {
    if (Array.isArray(node)) return node.forEach((n, i) => walk(n, `${path}[${i}]`))
    if (node && typeof node === 'object') {
      const o = node as Record<string, unknown>
      const keys = Object.keys(o)
      if (keys.length > 0 && keys.every((k) => k === 'pt' || k === 'en')) {
        // localized value
        for (const l of ['pt', 'en'] as const) {
          if (!(l in o) || o[l] === undefined || o[l] === '') {
            // the résumé PDF only exists in Portuguese on purpose
            if (path !== 'resume') missing.push(`${path}.${l}`)
          }
        }
        return
      }
      keys.forEach((k) => walk(o[k], path ? `${path}.${k}` : k))
    }
  }

  it('has every localized text in both languages', () => {
    walk(content, '')
    expect(missing).toEqual([])
  })

  it('has 12 month names per language', () => {
    const months = content.labels.months as Localized<string[]>
    expect(months.pt).toHaveLength(12)
    expect(months.en).toHaveLength(12)
  })
})

describe('assets and optional settings', () => {
  it('points at a résumé PDF that exists in public/', () => {
    const file = content.resume.pt
    expect(file).toBe('/tiago-dias-resume.pdf')
    expect(existsSync(`public${file}`)).toBe(true)
  })

  it('ships without photo and without analytics token', () => {
    expect(content.photo).toBe('')
    expect(content.analyticsToken).toBe('')
  })
})
