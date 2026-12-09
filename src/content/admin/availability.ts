import { AVAILABILITY_LIMITS } from "@/constants/domain";
import type { AvailabilityRangeErrorCode, DateKey } from "@/types/admin";
import { formatUtcDayLabel } from "@/utils/format";

export const AVAILABILITY_TEXT = {
  open: "Availability",
  title: (room: string) => `Availability · ${room}`,
  close: "Back to rooms",
  loadHint: "Days are free unless marked. Bookings made through Xenia show here as booked.",
  prevMonth: "Previous month",
  nextMonth: "Next month",
  weekdays: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"] as const,
  status: {
    free: "Available",
    booked: "Booked",
    blocked: "Removed",
  } as Record<string, string>,
  dayLabel: formatUtcDayLabel,
  dayAria: (date: DateKey, status: string) => `${formatUtcDayLabel(date)}: ${status}`,
  taken: "Taken days this month",
  noneTaken: "Nothing booked or removed this month.",
  change: "Change availability",
  from: "First night",
  until: "Check-out date",
  untilHint: "The night of the check-out date is not included.",
  action: "What to do",
  actions: {
    blocked: "Remove from availability",
    booked: "Mark as booked",
    free: "Make available again",
  } as Record<string, string>,
  note: "Note (optional)",
  notePlaceholder: "Guest name, or the reason (for example repairs)",
  nights: (count: number) => `${count} ${count === 1 ? "night" : "nights"}`,
  conflict: (days: DateKey[]) =>
    `Already taken: ${days.map(formatUtcDayLabel).join(", ")}. Make them available first, or pick other dates.`,
  badDates: "Choose both dates.",
  badRange: "The check-out date must be after the first night.",
  tooLong: `At most ${AVAILABILITY_LIMITS.maxNights} nights at a time.`,
  badNote: `The note can be at most ${AVAILABILITY_LIMITS.maxNoteLength} characters.`,
  takenOn: (date: DateKey) => `Already taken on ${formatUtcDayLabel(date)}.`,
  apply: "Apply",
  applying: "Saving…",
  done: {
    blocked: "Removed from availability.",
    booked: "Marked as booked.",
    free: "Available again.",
  } as Record<string, string>,
  failed: "Could not change availability. Try again.",
} as const;

export const AVAILABILITY_RANGE_MESSAGES: Record<AvailabilityRangeErrorCode, string> = {
  badDates: AVAILABILITY_TEXT.badDates,
  badRange: AVAILABILITY_TEXT.badRange,
  tooLong: AVAILABILITY_TEXT.tooLong,
  badNote: AVAILABILITY_TEXT.badNote,
};
