import { formatDate, sortNewestFirst } from './format'

const pt = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez']
const en = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

describe('formatDate', () => {
  it('writes month and year in the language of the month names', () => {
    expect(formatDate({ year: 2026, month: 8 }, pt)).toBe('ago 2026')
    expect(formatDate({ year: 2026, month: 8 }, en)).toBe('Aug 2026')
    expect(formatDate({ year: 2010, month: 2 }, en)).toBe('Feb 2010')
    expect(formatDate({ year: 2012, month: 12 }, pt)).toBe('dez 2012')
  })

  it('writes only the year when there is no month', () => {
    expect(formatDate({ year: 2020 }, pt)).toBe('2020')
  })
})

describe('sortNewestFirst', () => {
  it('orders by start date, newest first, without changing the input', () => {
    const items = [
      { start: { year: 2012, month: 7 } },
      { start: { year: 2026, month: 8 } },
      { start: { year: 2012, month: 12 } },
      { start: { year: 2020 } },
    ]
    expect(sortNewestFirst(items).map((i) => `${i.start.year}-${i.start.month ?? 0}`)).toEqual([
      '2026-8',
      '2020-0',
      '2012-12',
      '2012-7',
    ])
    expect(items[0].start.year).toBe(2012)
  })
})
