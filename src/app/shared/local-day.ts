/** Local midnight of `yyyy-mm-dd` (or end of that calendar day when `endOfDay === true`). */
export function parseLocalDayMs(raw: string, endOfDay: boolean): number | null {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(raw.trim());
  if (!m) {
    return null;
  }
  const y = Number(m[1]);
  const mo = Number(m[2]) - 1;
  const d = Number(m[3]);
  const dt = new Date(y, mo, d);
  if (dt.getFullYear() !== y || dt.getMonth() !== mo || dt.getDate() !== d) {
    return null;
  }
  return endOfDay ? new Date(y, mo, d + 1).getTime() - 1 : dt.getTime();
}
