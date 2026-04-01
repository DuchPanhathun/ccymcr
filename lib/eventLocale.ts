/** Prefer Khmer when site language is Khmer and a Khmer string exists; else English. */
export function pickEventLocale(
  isKhmer: boolean,
  km: string | null | undefined,
  en: string | null | undefined
): string {
  const k = (km ?? '').trim();
  const e = (en ?? '').trim();
  if (isKhmer && k) return k;
  return e || k;
}
