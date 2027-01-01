import type { DatePoint } from './types'

export function formatDate({ year, month }: DatePoint, months: string[]): string {
  return month ? `${months[month - 1]} ${year}` : String(year)
}

const key = ({ year, month }: DatePoint) => year * 100 + (month ?? 0)

export function sortNewestFirst<T extends { start: DatePoint }>(items: T[]): T[] {
  return [...items].sort((a, b) => key(b.start) - key(a.start))
}

/**
 * Prefixes a root path from the content file ('/photo.jpg') with the site's base path,
 * so the site also works under a sub-path such as GitHub Pages' '/repo-name/'.
 * Full URLs and empty strings are returned unchanged.
 */
export function withBase(path: string, base: string): string {
  if (!path.startsWith('/') || path.startsWith('//')) return path
  return `${base.replace(/\/+$/, '')}${path}`
}
