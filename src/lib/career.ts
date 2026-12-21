/** Anos completos entre `start` e `now`. */
export function fullYearsBetween(start: Date, now: Date): number {
  let years = now.getFullYear() - start.getFullYear()
  const beforeAnniversary =
    now.getMonth() < start.getMonth() ||
    (now.getMonth() === start.getMonth() && now.getDate() < start.getDate())
  if (beforeAnniversary) years -= 1
  return Math.max(0, years)
}

/** Troca o marcador `{anos}` pelo número de anos informado. */
export function withYears(text: string, years: number): string {
  return text.replaceAll('{anos}', String(years))
}
