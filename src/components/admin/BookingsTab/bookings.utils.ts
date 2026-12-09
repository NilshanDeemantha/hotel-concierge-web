import type { FilterOption } from "@/components/ui/FilterPills";
import { BOOKINGS_TEXT } from "@/content/admin/bookings";
import type { BadgeVariant } from "@/styles/primitives";
import type { BookingData } from "@/types/admin";
import { formatDateTime } from "@/utils/format";

export const BOOKING_STATUS_BADGE: Record<string, BadgeVariant> = {
  confirmed: "brand",
  completed: "ok",
  payment_pending: "neutral",
  cancelled: "muted",
};

export const BOOKING_FILTER_OPTIONS: ReadonlyArray<FilterOption> = [
  { value: "all", label: BOOKINGS_TEXT.all },
  ...Object.entries(BOOKINGS_TEXT.statuses).map(([value, label]) => ({ value, label })),
];

/** Derives display/filter status: confirmed stays whose check-out date has passed become `completed`. */
export function resolveBookingStatus(booking: BookingData, todayIso: string): string {
  if (booking.status === "confirmed" && todayIso && booking.checkOut && booking.checkOut < todayIso) {
    return "completed";
  }
  return booking.status;
}

/** Returns true when a booking's stay window overlaps `[fromDate, toDate]` (inclusive bounds). */
export function matchesBookingDateRange(booking: BookingData, fromDate: string, toDate: string): boolean {
  if (fromDate && booking.checkOut < fromDate) return false;
  if (toDate && booking.checkIn > toDate) return false;
  return true;
}

/** Formats the status-specific payment or cancellation note displayed on a booking card. */
export function formatBookingStatusNote(booking: BookingData, todayIso = ""): string {
  const effectiveStatus = resolveBookingStatus(booking, todayIso);
  if (effectiveStatus === "completed") {
    return BOOKINGS_TEXT.completedStayNote(booking.checkOut);
  }
  if (booking.status === "payment_pending") {
    return BOOKINGS_TEXT.payUntil(formatDateTime(booking.paymentDeadline));
  }
  if (booking.status === "confirmed") {
    return BOOKINGS_TEXT.paidOn(formatDateTime(booking.paidAt));
  }
  const reason = BOOKINGS_TEXT.reasons[booking.cancelReason] ?? "";
  if (booking.refundStatus === "failed") return `${reason} · ${BOOKINGS_TEXT.refundFailed}`;
  if (booking.refundStatus === "done") {
    return `${reason} · ${BOOKINGS_TEXT.refund(BOOKINGS_TEXT.total(booking.refundLKR), booking.refundPercent)}`;
  }
  return reason;
}
