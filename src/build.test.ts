// @vitest-environment node
import { execSync } from 'node:child_process'
import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { extname, join } from 'node:path'

function filesIn(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? filesIn(join(dir, e.name)) : [join(dir, e.name)],
  )
}

describe('production build (AC20, AC21, AC22)', () => {
  let html = ''
  let files: string[] = []

  beforeAll(() => {
    execSync('bun run build', { stdio: 'pipe' })
    html = readFileSync('dist/index.html', 'utf8')
    files = filesIn('dist')
  }, 120_000)

  it('outputs static files only', () => {
    const allowed = new Set(['.html', '.js', '.css', '.woff2', '.pdf', '.svg', '.png'])
    expect(files.filter((f) => !allowed.has(extname(f)))).toEqual([])
    expect(existsSync('dist-ssr')).toBe(false)
    expect(files).toEqual(
      expect.arrayContaining(['dist/index.html', 'dist/tiago-dias-resume.pdf', 'dist/favicon.svg', 'dist/og-image.png']),
    )
  })

  it('ships Portuguese title, meta description, Open Graph, Twitter and favicon', () => {
    expect(html).toContain('<html lang="pt-BR">')
    expect(html).toContain('<title>Tiago Dias | Especialista Comercial B2B</title>')
    expect(html).toMatch(/<meta name="description" content="Tiago Dias, especialista comercial/)
    for (const tag of ['og:title', 'og:description', 'og:image', 'twitter:title', 'twitter:description', 'twitter:image'])
      expect(html).toMatch(new RegExp(`<meta (property|name)="${tag}" content="[^"]+">`))
    expect(html).toContain('<meta name="twitter:card" content="summary_large_image">')
    expect(html).toContain('<link rel="icon" href="/favicon.svg"')
  })

  it('carries the Portuguese content in the static HTML, for visitors without JavaScript', () => {
    expect(html).toContain('Profissional da Área Comercial de Vendas com mais de 17 anos')
    for (const company of ['Grupo 3corações', 'TDO Assessoria Empresarial', 'ADS Group', 'Mimaki Brasil', 'Financeira Alfa'])
      expect(html).toContain(company)
    // React's server renderer puts <!-- --> between adjacent text nodes
    expect(html.replace(/<!-- -->/g, '')).toContain('ago 2026 – <b>Atual</b>')
    expect(html).toContain('href="/tiago-dias-resume.pdf"')
    expect(html).toContain('href="mailto:ti_oliveira@hotmail.com"')
    // the theme script that avoids a flash is in the head
    expect(html.indexOf("setAttribute('data-theme'")).toBeLessThan(html.indexOf('</head>'))
  })

  it('has no analytics script or request while the token is empty', () => {
    expect(html).not.toMatch(/cloudflareinsights|data-cf-beacon/)
    const js = files.filter((f) => f.endsWith('.js')).map((f) => readFileSync(f, 'utf8'))
    expect(js.some((s) => s.includes('cloudflareinsights'))).toBe(false)
  })
})
