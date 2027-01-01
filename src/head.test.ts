import { content } from './content'
import { injectApp, injectHead, renderHead } from './head'

const head = renderHead(content)

describe('renderHead (AC20)', () => {
  it('has the Portuguese title and meta description from the content file', () => {
    expect(head).toContain('<title>Tiago Dias | Especialista Comercial B2B</title>')
    expect(head).toMatch(/<meta name="description" content="Tiago Dias, especialista comercial com mais de 17 anos/)
  })

  it('has Open Graph tags with title, description and image', () => {
    expect(head).toContain('<meta property="og:title" content="Tiago Dias | Especialista Comercial B2B">')
    expect(head).toMatch(/<meta property="og:description" content="Tiago Dias, especialista comercial/)
    expect(head).toContain('<meta property="og:image" content="/og-image.png">')
    expect(head).toContain('<meta property="og:type" content="website">')
    expect(head).toContain('<meta property="og:locale" content="pt_BR">')
  })

  it('has Twitter card tags with title, description and image', () => {
    expect(head).toContain('<meta name="twitter:card" content="summary_large_image">')
    expect(head).toContain('<meta name="twitter:title" content="Tiago Dias | Especialista Comercial B2B">')
    expect(head).toMatch(/<meta name="twitter:description" content="Tiago Dias, especialista comercial/)
    expect(head).toContain('<meta name="twitter:image" content="/og-image.png">')
  })

  it('has the favicon from the content file', () => {
    expect(head).toContain('<link rel="icon" href="/favicon.svg" type="image/svg+xml">')
  })

  it('makes the share image and page URL absolute when the site address is set', () => {
    const h = renderHead({ ...content, seo: { ...content.seo, siteUrl: 'https://example.com/' } })
    expect(h).toContain('<meta property="og:image" content="https://example.com/og-image.png">')
    expect(h).toContain('<meta name="twitter:image" content="https://example.com/og-image.png">')
    expect(h).toContain('<meta property="og:url" content="https://example.com/">')
  })

  it('puts the favicon and share image under the base path when served from a sub-path', () => {
    const h = renderHead(content, '/tdias-portifolio/')
    expect(h).toContain('<link rel="icon" href="/tdias-portifolio/favicon.svg" type="image/svg+xml">')
    expect(h).toContain('<meta property="og:image" content="/tdias-portifolio/og-image.png">')
  })

  it('has no og:url without a site address', () => {
    expect(head).not.toContain('og:url')
  })

  it('escapes text so content cannot break the markup', () => {
    const h = renderHead({
      ...content,
      seo: { ...content.seo, title: 'A "quoted" <b> & more', description: 'x' },
    })
    expect(h).toContain('<title>A &quot;quoted&quot; &lt;b&gt; &amp; more</title>')
    expect(h).not.toContain('<b>')
  })

  it('falls back to English when the Portuguese title is missing', () => {
    const h = renderHead({ ...content, seo: { ...content.seo, title: { en: 'Only English' } } })
    expect(h).toContain('<title>Only English</title>')
  })
})

describe('analytics (AC21)', () => {
  it('loads the Cloudflare Web Analytics script when a token is set', () => {
    const h = renderHead({ ...content, analyticsToken: 'abc123' })
    expect(h).toContain('<script defer src="https://static.cloudflareinsights.com/beacon.min.js"')
    expect(h).toContain('data-cf-beacon="{&quot;token&quot;: &quot;abc123&quot;}"')
  })

  it('adds no script and no request when the token is empty', () => {
    expect(head).not.toContain('<script')
    expect(head).not.toContain('cloudflare')
  })

  it('treats a blank token as empty', () => {
    expect(renderHead({ ...content, analyticsToken: '   ' })).not.toContain('<script')
  })
})

describe('injection into index.html', () => {
  const template = '<head><!--seo--></head><body><div id="root"></div></body>'

  it('replaces the head placeholder', () => {
    expect(injectHead(template, content)).toContain('<title>Tiago Dias | Especialista Comercial B2B</title>')
    expect(injectHead(template, content)).not.toContain('<!--seo-->')
  })

  it('puts the prerendered markup inside the root element', () => {
    expect(injectApp(template, '<h1>Hi $& there</h1>')).toContain('<div id="root"><h1>Hi $& there</h1></div>')
  })

  it('fails loudly when the root element is missing', () => {
    expect(() => injectApp('<body></body>', 'x')).toThrow()
  })
})
