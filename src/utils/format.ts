import { APP_LOCALE } from "@/constants/domain";
import type { DateKey } from "@/types/admin";

export const EMPTY_DATE_FALLBACK = "—";

/** Formats a whole-number price in the hotel's configured currency (e.g. "LKR 25,000"). */
export function formatCurrency(amount: number): string {
  return `${APP_LOCALE.currency} ${amount.toLocaleString(APP_LOCALE.locale)}`;
}

/** Formats a Date as local date + time, or returns the fallback when missing. */
export function formatDateTime(date: Date | null, fallback = EMPTY_DATE_FALLBACK): string {
  return date ? date.toLocaleString() : fallback;
}

/** Formats a Date concisely (e.g. "2 Dec, 02:30 pm"), or returns the fallback when missing. */
export function formatShortDateTime(date: Date | null, fallback = EMPTY_DATE_FALLBACK): string {
  return date
    ? date.toLocaleString([], { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" })
    : fallback;
}

/** Formats a timestamp (ms) or Date as local HH:MM time. */
export function formatTime(value: number | Date): string {
  const date = value instanceof Date ? value : new Date(value);
  return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

/** Formats a UTC ISO date key ("YYYY-MM-DD") as a short day label (e.g. "2 Dec"). */
export function formatUtcDayLabel(date: DateKey): string {
  return new Date(`${date}T00:00:00Z`).toLocaleDateString(APP_LOCALE.locale, {
    day: "numeric",
    month: "short",
    timeZone: "UTC",
  });
}

/** Formats a UTC month Date as "Month Year" (e.g. "December 2026"). */
export function formatUtcMonthYear(date: Date): string {
  return date.toLocaleDateString(undefined, { month: "long", year: "numeric", timeZone: "UTC" });
}
