import { withBase } from './format'
import { pick } from './i18n'
import type { Content } from './types'

const escapeHtml = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

const BEACON = 'https://static.cloudflareinsights.com/beacon.min.js'

/**
 * Head tags of the shipped static HTML, always with the Portuguese values (AC20).
 * The Cloudflare script is added only when a token is set (AC21).
 * `basePath` is Vite's `base` ('/' or e.g. '/repo-name/' on GitHub Pages).
 */
export function renderHead(content: Content, basePath = '/'): string {
  const { seo } = content
  const title = escapeHtml(pick(seo.title, 'pt')?.value ?? content.name)
  const description = escapeHtml(pick(seo.description, 'pt')?.value ?? '')
  const base = seo.siteUrl.trim().replace(/\/+$/, '')
  const image = escapeHtml(
    /^https?:\/\//.test(seo.image) ? seo.image : base ? `${base}${seo.image}` : withBase(seo.image, basePath),
  )
  const lines = [
    `<title>${title}</title>`,
    `<meta name="description" content="${description}">`,
    `<link rel="icon" href="${escapeHtml(withBase(seo.favicon, basePath))}" type="image/svg+xml">`,
    `<meta property="og:type" content="website">`,
    `<meta property="og:locale" content="pt_BR">`,
    `<meta property="og:site_name" content="${escapeHtml(content.name)}">`,
    `<meta property="og:title" content="${title}">`,
    `<meta property="og:description" content="${description}">`,
    `<meta property="og:image" content="${image}">`,
    ...(base ? [`<meta property="og:url" content="${escapeHtml(base)}/">`] : []),
    `<meta name="twitter:card" content="summary_large_image">`,
    `<meta name="twitter:title" content="${title}">`,
    `<meta name="twitter:description" content="${description}">`,
    `<meta name="twitter:image" content="${image}">`,
  ]
  const token = content.analyticsToken.trim()
  if (token) {
    const data = escapeHtml(JSON.stringify({ token }).replace('{"token":"', '{"token": "'))
    lines.push(`<script defer src="${BEACON}" data-cf-beacon="${data}"></script>`)
  }
  return lines.join('\n    ')
}

/** Replaces `<!--seo-->` in index.html with the head tags. */
export function injectHead(html: string, content: Content, basePath = '/'): string {
  return html.replace('<!--seo-->', () => renderHead(content, basePath))
}

/** Puts the prerendered markup inside `<div id="root">`. */
export function injectApp(html: string, appHtml: string): string {
  if (!html.includes('<div id="root"></div>')) throw new Error('index.html has no empty <div id="root"></div>')
  return html.replace('<div id="root"></div>', () => `<div id="root">${appHtml}</div>`)
}
