import type { MacroEntry, Meal } from '../types/workout';

// ─── Weight calculations ────────────────────────────────────────────────────

/** Round to nearest step (2.5 for kg, 5 for lbs) */
export function calcWeightFromPR(
  pr: number,
  fraction: number,
  unit: 'kg' | 'lbs' = 'kg'
): number {
  const step = unit === 'kg' ? 2.5 : 5;
  return Math.round((pr * fraction) / step) * step;
}

/** Format computed weight as a readable string, e.g. "102.5 kg" */
export function formatWeight(weight: number, unit: 'kg' | 'lbs'): string {
  return `${weight} ${unit}`;
}

// ─── Nutrition calculations ─────────────────────────────────────────────────

/** Calories from a single macro entry */
export function calcCalories(macros: MacroEntry): number {
  return macros.protein * 4 + macros.carbs * 4 + macros.fat * 9;
}

/** Sum macros across all meals */
export function sumMacros(meals: Meal[]): MacroEntry {
  return meals.reduce(
    (acc, m) => ({
      protein: acc.protein + (m.protein || 0),
      carbs: acc.carbs + (m.carbs || 0),
      fat: acc.fat + (m.fat || 0),
    }),
    { protein: 0, carbs: 0, fat: 0 }
  );
}

// ─── Date utilities ─────────────────────────────────────────────────────────

/** Returns today as "YYYY-MM-DD" in local time */
export function todayISO(): string {
  const d = new Date();
  return formatDate(d);
}

/** Formats a Date as "YYYY-MM-DD" in local time */
export function formatDate(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

/** Parses "YYYY-MM-DD" as a local Date (not UTC) */
export function parseDate(iso: string): Date {
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(y, m - 1, d);
}

/** Add n days to an ISO date string */
export function addDays(iso: string, n: number): string {
  const d = parseDate(iso);
  d.setDate(d.getDate() + n);
  return formatDate(d);
}

const WEEKDAY_NAMES = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'];
const MONTH_NAMES = ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月'];

/** Format ISO date for display, e.g. "周三 4月9日" */
export function displayDate(iso: string): string {
  const d = parseDate(iso);
  const weekday = WEEKDAY_NAMES[d.getDay()];
  const month = MONTH_NAMES[d.getMonth()];
  const day = d.getDate();
  return `${weekday} ${month}${day}日`;
}

/** Generate a simple unique id */
export function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
}
