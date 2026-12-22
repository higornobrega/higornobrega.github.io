import { fullYearsBetween, withYears } from './career'

describe('fullYearsBetween', () => {
  const start = new Date(2021, 5, 1)

  it('conta só anos completos', () => {
    expect(fullYearsBetween(start, new Date(2026, 11, 21))).toBe(5)
    expect(fullYearsBetween(start, new Date(2026, 4, 31))).toBe(4)
    expect(fullYearsBetween(start, new Date(2026, 5, 1))).toBe(5)
  })

  it('nunca devolve número negativo', () => {
    expect(fullYearsBetween(start, new Date(2020, 0, 1))).toBe(0)
  })
})

describe('withYears', () => {
  it('troca todos os marcadores', () => {
    expect(withYears('há {anos} anos, {anos}', 5)).toBe('há 5 anos, 5')
  })
})
