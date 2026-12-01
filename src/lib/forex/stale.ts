/**
 * Starost podatkov. FRED datum je referenčni datum opazovanja (pri mesečnih serijah 1. v mesecu),
 * zato je mesečni podatek ob objavi že ~30–45 dni "star".
 */
export const STALE_DAYS = {
  rates: 45,       // obrestne mere CB (dnevne ali mesečne serije)
  yields: 45,      // donosnosti obveznic
  indicators: 90,  // CPI, brezposelnost … (mesečni/četrtletni z zamikom objave)
} as const;

export function ageDays(date: string | null | undefined, now: Date = new Date()): number | null {
  if (!date) return null;
  const t = Date.parse(date);
  if (Number.isNaN(t)) return null;
  return Math.floor((now.getTime() - t) / 86_400_000);
}

export function isStale(date: string | null | undefined, maxDays: number): boolean {
  const a = ageDays(date);
  return a !== null && a > maxDays;
}

/** "2026-10-01" → "1. 10. 2026" */
export function fmtDate(date: string | null | undefined): string {
  if (!date) return "—";
  const [y, m, d] = date.split("-");
  if (!y || !m || !d) return date;
  return `${Number(d)}. ${Number(m)}. ${y}`;
}
