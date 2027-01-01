import { detectLanguage, pick, htmlLang, resolveInitialLanguage, LANG_STORAGE_KEY } from './i18n'

describe('detectLanguage (AC12)', () => {
  it.each([
    ['en', 'en'],
    ['en-US', 'en'],
    ['en-GB', 'en'],
    ['EN-au', 'en'],
    ['pt-BR', 'pt'],
    ['pt', 'pt'],
    ['es-ES', 'pt'],
    ['fr', 'pt'],
    ['de-DE', 'pt'],
    ['', 'pt'],
  ])('browser language %s gives %s', (browser, expected) => {
    expect(detectLanguage(browser, null)).toBe(expected)
  })

  it('treats a missing browser language as Portuguese', () => {
    expect(detectLanguage(undefined, null)).toBe('pt')
  })

  it('lets a stored choice win over the browser language (AC13)', () => {
    expect(detectLanguage('en-US', 'pt')).toBe('pt')
    expect(detectLanguage('pt-BR', 'en')).toBe('en')
  })

  it('ignores a stored value that is not a language', () => {
    expect(detectLanguage('en-US', 'fr')).toBe('en')
  })
})

describe('resolveInitialLanguage', () => {
  beforeEach(() => localStorage.clear())

  it('reads the browser language when nothing is stored', () => {
    expect(resolveInitialLanguage('en-US')).toBe('en')
    expect(resolveInitialLanguage('pt-BR')).toBe('pt')
  })

  it('reads the stored choice from localStorage', () => {
    localStorage.setItem(LANG_STORAGE_KEY, 'pt')
    expect(resolveInitialLanguage('en-US')).toBe('pt')
  })

  it('survives a broken localStorage', () => {
    const spy = vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
      throw new Error('denied')
    })
    expect(resolveInitialLanguage('en-US')).toBe('en')
    spy.mockRestore()
  })
})

describe('pick with fallback (AC15)', () => {
  it('returns the text of the current language', () => {
    expect(pick({ pt: 'Olá', en: 'Hello' }, 'en')).toEqual({ value: 'Hello', lang: 'en', fallback: false })
    expect(pick({ pt: 'Olá', en: 'Hello' }, 'pt')).toEqual({ value: 'Olá', lang: 'pt', fallback: false })
  })

  it('falls back to the other language when the text is missing or empty', () => {
    expect(pick({ pt: 'Olá' }, 'en')).toEqual({ value: 'Olá', lang: 'pt', fallback: true })
    expect(pick({ pt: 'Olá', en: '' }, 'en')).toEqual({ value: 'Olá', lang: 'pt', fallback: true })
    expect(pick({ en: 'Hello' }, 'pt')).toEqual({ value: 'Hello', lang: 'en', fallback: true })
  })

  it('uses a plain string in both languages without marking a fallback', () => {
    expect(pick('SAP', 'en')).toEqual({ value: 'SAP', lang: 'en', fallback: false })
    expect(pick('SAP', 'pt')).toEqual({ value: 'SAP', lang: 'pt', fallback: false })
  })

  it('falls back for lists and treats an empty list as missing', () => {
    expect(pick({ pt: ['a', 'b'], en: [] }, 'en')).toEqual({ value: ['a', 'b'], lang: 'pt', fallback: true })
  })

  it('returns undefined when neither language has a value', () => {
    expect(pick({}, 'en')).toBeUndefined()
    expect(pick(undefined, 'pt')).toBeUndefined()
    expect(pick({ pt: '', en: '' }, 'pt')).toBeUndefined()
  })
})

describe('htmlLang', () => {
  it('maps languages to the html lang attribute', () => {
    expect(htmlLang('pt')).toBe('pt-BR')
    expect(htmlLang('en')).toBe('en')
  })
})

describe('résumé file fallback (AC11, AC15)', () => {
  it('serves the only available file in both languages', () => {
    const resume = { pt: '/cv.pdf' }
    expect(pick(resume, 'pt')?.value).toBe('/cv.pdf')
    expect(pick(resume, 'en')?.value).toBe('/cv.pdf')
  })

  it('serves a per-language file when both exist', () => {
    const resume = { pt: '/cv.pdf', en: '/resume.pdf' }
    expect(pick(resume, 'en')?.value).toBe('/resume.pdf')
  })
})
