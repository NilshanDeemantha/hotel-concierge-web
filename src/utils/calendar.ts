import { AVAILABILITY_LIMITS, VALIDATION_PATTERNS } from "@/constants/domain";
import type { DateKey } from "@/types/admin";

const MS_PER_DAY = 86_400_000;

export function toUtcDate(date: DateKey): Date {
  return new Date(`${date}T00:00:00Z`);
}

export function monthStartDate(month: string): Date {
  return new Date(`${month}-01T00:00:00Z`);
}

/** Formats a local Date instance as "YYYY-MM-DD". */
export function dateKey(date: Date): DateKey {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}

/** Adds `delta` calendar days to a "YYYY-MM-DD" key in UTC. */
export function addDays(date: DateKey, delta: number): DateKey {
  const next = toUtcDate(date);
  next.setUTCDate(next.getUTCDate() + delta);
  return next.toISOString().slice(0, 10);
}

/** Moves a "YYYY-MM" month key forward or backward by `delta` months. */
export function shiftMonth(month: string, delta: number): string {
  const next = monthStartDate(month);
  next.setUTCMonth(next.getUTCMonth() + delta);
  return next.toISOString().slice(0, 7);
}

/** Computes the nights from `from` (inclusive) to `until` (exclusive). Returns empty on invalid ranges. */
export function nightsBetween(from: DateKey, until: DateKey, maxCount: number = AVAILABILITY_LIMITS.maxNights + 1): DateKey[] {
  if (!VALIDATION_PATTERNS.isoDate.test(from) || !VALIDATION_PATTERNS.isoDate.test(until)) return [];
  const count = Math.round((toUtcDate(until).getTime() - toUtcDate(from).getTime()) / MS_PER_DAY);
  return count > 0 ? Array.from({ length: Math.min(count, maxCount) }, (_, i) => addDays(from, i)) : [];
}

/** Builds the Monday-first calendar grid metadata for a "YYYY-MM" month. */
export function buildMonthGrid(month: string) {
  const first = monthStartDate(month);
  const leadingBlanks = (first.getUTCDay() + 6) % 7; // Monday = 0
  const daysInMonth = new Date(Date.UTC(first.getUTCFullYear(), first.getUTCMonth() + 1, 0)).getUTCDate();
  const days: DateKey[] = Array.from(
    { length: daysInMonth },
    (_, i) => `${month}-${String(i + 1).padStart(2, "0")}`,
  );
  return { first, leadingBlanks, days };
}

/** Parses an "HH:MM" 24-hour string into total minutes since midnight. */
export function parseTimeToMinutes(time: string): number {
  return Number(time.slice(0, 2)) * 60 + Number(time.slice(3, 5));
}
