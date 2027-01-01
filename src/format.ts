import type { DatePoint } from './types'

export function formatDate({ year, month }: DatePoint, months: string[]): string {
  return month ? `${months[month - 1]} ${year}` : String(year)
}

const key = ({ year, month }: DatePoint) => year * 100 + (month ?? 0)

export function sortNewestFirst<T extends { start: DatePoint }>(items: T[]): T[] {
  return [...items].sort((a, b) => key(b.start) - key(a.start))
}
