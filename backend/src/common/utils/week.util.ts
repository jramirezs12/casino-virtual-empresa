import { toZonedTime, fromZonedTime } from 'date-fns-tz';
import { addDays, addWeeks, format, startOfWeek } from 'date-fns';

// Week key tipo YYYY-WW (semana empieza lunes)
export function getWeekKey(date: Date, tz: string): string {
  const zoned = toZonedTime(date, tz);
  const weekStart = startOfWeek(zoned, { weekStartsOn: 1 }); // Lunes
  const onejan = new Date(weekStart.getFullYear(), 0, 1);
  const week = Math.ceil((((weekStart.getTime() - onejan.getTime()) / 86400000) + onejan.getDay() + 1) / 7);
  return `${weekStart.getFullYear()}-${String(week).padStart(2, '0')}`;
}

export function getWeekDates(weekKey: string, tz: string): string[] {
  const [y, w] = weekKey.split('-').map(v => parseInt(v, 10));
  // lunes de la semana ISO aproximada: lunes de la semana de (4 de enero) + (w-1) semanas
  const jan4 = new Date(y, 0, 4);
  const monday = startOfWeek(addWeeks(jan4, w - 1), { weekStartsOn: 1 });
  return Array.from({ length: 7 }).map((_, i) => format(addDays(monday, i), 'yyyy-MM-dd'));
}

export function getCurrentAndNextWeeks(nowUTC: Date, tz: string) {
  const current = getWeekKey(nowUTC, tz);
  const next = getWeekKey(addWeeks(nowUTC, 1), tz);
  const inTwo = getWeekKey(addWeeks(nowUTC, 2), tz);
  return { current, next, inTwo };
}

export function isSaturdayMidnight(nowUTC: Date, tz: string): boolean {
  const z = toZonedTime(nowUTC, tz);
  return z.getDay() === 6 && z.getHours() === 0;
}