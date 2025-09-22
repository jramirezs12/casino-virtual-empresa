export function nextWeekKeyFromNow(): string {
  const now = new Date();
  const startYear = new Date(now.getFullYear(), 0, 1);
  const week = Math.ceil((((now.getTime() - startYear.getTime()) / 86400000) + startYear.getDay() + 1) / 7);
  const next = week + 1;
  return `${now.getFullYear()}-${String(next).padStart(2, '0')}`;
}