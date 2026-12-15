import type { FilterOption } from "@/components/ui/FilterPills";
import { BOOKINGS_TEXT } from "@/content/admin/bookings";
import type { BadgeVariant } from "@/styles/primitives";
import type { BookingData, DiningRequestData, FolioLineItem } from "@/types/admin";
import { dateKey } from "@/utils/calendar";
import { formatCurrency, formatDateTime, formatShortDateTime } from "@/utils/format";

export const BOOKING_STATUS_BADGE: Record<string, BadgeVariant> = {
  checked_in: "accent",
  confirmed: "brand",
  checked_out: "ok",
  completed: "ok",
  payment_pending: "neutral",
  cancelled: "muted",
};

const FILTER_STATUS_KEYS = [
  "checked_in",
  "confirmed",
  "checked_out",
  "payment_pending",
  "cancelled",
] as const;

export const BOOKING_FILTER_OPTIONS: ReadonlyArray<FilterOption> = [
  { value: "all", label: BOOKINGS_TEXT.all },
  ...FILTER_STATUS_KEYS.map((value) => ({ value, label: BOOKINGS_TEXT.statuses[value] ?? value })),
];

/**
 * Derives display/filter status:
 * - Explicit `checked_in` and `checked_out` win.
 * - Legacy `confirmed` stays whose check-out date has passed fold into `checked_out`.
 */
export function resolveBookingStatus(booking: BookingData, todayIso: string): string {
  if (booking.status === "checked_in") return "checked_in";
  if (booking.status === "checked_out") return "checked_out";
  if (booking.status === "confirmed" && todayIso && booking.checkOut && booking.checkOut < todayIso) {
    return "checked_out";
  }
  return booking.status;
}

/** Returns true when a booking's stay window overlaps `[fromDate, toDate]` (inclusive bounds). */
export function matchesBookingDateRange(booking: BookingData, fromDate: string, toDate: string): boolean {
  if (fromDate && booking.checkOut < fromDate) return false;
  if (toDate && booking.checkIn > toDate) return false;
  return true;
}

/** Formats the status-specific operational, payment, or cancellation note displayed on a booking card. */
export function formatBookingStatusNote(booking: BookingData, todayIso = ""): string {
  if (booking.status === "checked_in") {
    const keys = booking.checkInRegistration?.keyCardsIssued ?? 1;
    return BOOKINGS_TEXT.checkedInNote(formatShortDateTime(booking.checkedInAt), keys);
  }
  if (booking.status === "checked_out") {
    const extras = booking.checkoutSettlement?.totalExtrasLKR ?? 0;
    return BOOKINGS_TEXT.checkedOutNote(
      formatShortDateTime(booking.checkedOutAt) !== "—"
        ? formatShortDateTime(booking.checkedOutAt)
        : booking.actualCheckOutDate || booking.checkOut,
      extras,
    );
  }
  const effectiveStatus = resolveBookingStatus(booking, todayIso);
  if (effectiveStatus === "checked_out") {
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

export type EvaluatedDiningOrder = {
  request: DiningRequestData;
  includedInMealPlan: boolean;
  billableLKR: number;
};

export type BookingDiningSummary = {
  extraOrders: EvaluatedDiningOrder[];
  includedOrders: EvaluatedDiningOrder[];
  openKitchenCount: number;
  extraDiningLKR: number;
};

function serviceDayIso(req: DiningRequestData): string {
  const dt = req.requestedFor ?? req.createdAt;
  return dt ? dateKey(dt) : "";
}

/**
 * Evaluates all non-cancelled dining orders belonging to `booking` against its `BB` / `HB` / `FB` meal plan,
 * mirroring the server's `dining/meal_plan.py` logic so extra (billable) meals are always accurate.
 */
export function evaluateBookingDiningOrders(
  booking: BookingData,
  allDiningRequests: ReadonlyArray<DiningRequestData>,
): BookingDiningSummary {
  const plan = (booking.mealPlan || "BB").toUpperCase();
  const party = Math.max(1, (booking.adults || 1) + (booking.children || 0));
  const nights = Math.max(1, booking.nights || 1);
  const stayCap = party * nights;

  const matching = allDiningRequests
    .filter(
      (req) =>
        req.status !== "cancelled" &&
        ((req.bookingId && req.bookingId === booking.id) ||
          (!req.bookingId && Boolean(booking.reference) && req.bookingReference === booking.reference)),
    )
    .slice()
    .sort((a, b) => {
      const aReq = a.requestedFor?.getTime() ?? a.createdAt?.getTime() ?? Infinity;
      const bReq = b.requestedFor?.getTime() ?? b.createdAt?.getTime() ?? Infinity;
      if (aReq !== bReq) return aReq - bReq;
      const aCreated = a.createdAt?.getTime() ?? Infinity;
      const bCreated = b.createdAt?.getTime() ?? Infinity;
      return aCreated - bCreated || a.id.localeCompare(b.id);
    });

  const breakfastByDay = new Map<string, number>();
  let breakfastTotal = 0;
  const extraByDay = new Map<string, number>();
  let extraTotal = 0;
  const fbByDay = new Map<string, number>();
  const fbTotal: Record<string, number> = { lunch: 0, dinner: 0 };

  const extraOrders: EvaluatedDiningOrder[] = [];
  const includedOrders: EvaluatedDiningOrder[] = [];
  let openKitchenCount = 0;

  for (const req of matching) {
    if (req.status === "requested" || req.status === "preparing") {
      openKitchenCount += 1;
    }

    const meal = (req.meal || "").toLowerCase();
    const day = serviceDayIso(req);
    let included: boolean;

    if (meal === "breakfast") {
      const usedToday = breakfastByDay.get(day) ?? 0;
      if (usedToday < party && breakfastTotal < stayCap) {
        included = true;
        breakfastByDay.set(day, usedToday + 1);
        breakfastTotal += 1;
      } else {
        included = false;
      }
    } else if (plan === "BB") {
      included = false;
    } else if (plan === "HB") {
      const usedToday = extraByDay.get(day) ?? 0;
      if (usedToday < party && extraTotal < stayCap) {
        included = true;
        extraByDay.set(day, usedToday + 1);
        extraTotal += 1;
      } else {
        included = false;
      }
    } else {
      const key = `${meal}:${day}`;
      const usedToday = fbByDay.get(key) ?? 0;
      const usedStay = fbTotal[meal] ?? 0;
      if (usedToday < party && usedStay < stayCap) {
        included = true;
        fbByDay.set(key, usedToday + 1);
        fbTotal[meal] = usedStay + 1;
      } else {
        included = false;
      }
    }

    // Respect explicit server flag if stored, otherwise use deterministic calculation.
    const finalIncluded = req.includedInMealPlan !== null ? req.includedInMealPlan : included;
    const billableLKR = finalIncluded ? 0 : (req.billableLKR ?? req.totalLKR);

    const entry: EvaluatedDiningOrder = {
      request: req,
      includedInMealPlan: finalIncluded,
      billableLKR,
    };

    if (finalIncluded) {
      includedOrders.push(entry);
    } else {
      extraOrders.push(entry);
    }
  }

  const extraDiningLKR = extraOrders.reduce((sum, item) => sum + item.billableLKR, 0);
  return {
    extraOrders,
    includedOrders,
    openKitchenCount,
    extraDiningLKR,
  };
}

export type FolioTotals = {
  extraDiningLKR: number;
  incidentalsLKR: number;
  grossExtrasLKR: number;
  maxDiscountLKR: number;
  discountLKR: number;
  totalExtrasLKR: number;
  paidMidStayLKR: number;
  balanceDueLKR: number;
};

/** Pure financial summary for mid-stay folio edits and zero-balance check-out settlement. */
export function computeFolioTotals(params: {
  extraOrders: ReadonlyArray<EvaluatedDiningOrder>;
  folioItems: ReadonlyArray<FolioLineItem>;
  settledDiningIds: ReadonlyArray<string>;
  discountLKR: number;
}): FolioTotals {
  const settledSet = new Set(params.settledDiningIds);
  const extraDiningLKR = params.extraOrders.reduce((sum, o) => sum + o.billableLKR, 0);
  const paidDiningLKR = params.extraOrders
    .filter((o) => settledSet.has(o.request.id))
    .reduce((sum, o) => sum + o.billableLKR, 0);

  const incidentalsLKR = params.folioItems.reduce((sum, item) => sum + item.totalLKR, 0);
  const paidIncidentalsLKR = params.folioItems
    .filter((item) => item.paid)
    .reduce((sum, item) => sum + item.totalLKR, 0);

  const grossExtrasLKR = extraDiningLKR + incidentalsLKR;
  const rawPaidMidStayLKR = paidDiningLKR + paidIncidentalsLKR;
  const maxDiscountLKR = Math.max(0, grossExtrasLKR - rawPaidMidStayLKR);
  const discountLKR = Math.min(maxDiscountLKR, Math.max(0, Math.round(params.discountLKR || 0)));
  const totalExtrasLKR = grossExtrasLKR - discountLKR;
  const paidMidStayLKR = Math.min(totalExtrasLKR, rawPaidMidStayLKR);
  const balanceDueLKR = Math.max(0, totalExtrasLKR - paidMidStayLKR);

  return {
    extraDiningLKR,
    incidentalsLKR,
    grossExtrasLKR,
    maxDiscountLKR,
    discountLKR,
    totalExtrasLKR,
    paidMidStayLKR,
    balanceDueLKR,
  };
}

export function formatFolioSummaryPill(extraLKR: number): string {
  return `${BOOKINGS_TEXT.extrasLabel}: ${formatCurrency(extraLKR)}`;
}
