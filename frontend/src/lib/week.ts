// Utilidades compatibles con el backend (semana ISO, lunes inicio)
import { addDays, addWeeks, startOfWeek } from 'date-fns';

export function getWeekKey(date: Date): string {
  // Aproximación ISO como en el backend
  const weekStart = startOfWeek(date, { weekStartsOn: 1 });
  const onejan = new Date(weekStart.getFullYear(), 0, 1);
  const week = Math.ceil((((weekStart.getTime() - onejan.getTime()) / 86400000) + onejan.getDay() + 1) / 7);
  return `${weekStart.getFullYear()}-${String(week).padStart(2, '0')}`;
}

export function nextWeekKeyFromNow(): string {
  const now = new Date();
  const next = addWeeks(now, 1);
  return getWeekKey(next);
}

export function getWeekDatesFromWeekKey(weekKey: string): string[] {
  const [y, w] = weekKey.split('-').map(v => parseInt(v, 10));
  const jan4 = new Date(y, 0, 4);
  const monday = startOfWeek(addWeeks(jan4, w - 1), { weekStartsOn: 1 });
  return Array.from({ length: 7 }).map((_, i) => {
    const d = addDays(monday, i);
    return d.toISOString().slice(0, 10);
  });
}