import type { FilterOption } from "@/components/ui/FilterPills";
import { PAYMENTS_TEXT } from "@/content/admin/payments";
import type { BadgeVariant } from "@/styles/primitives";
import type { BookingData, PaymentData } from "@/types/admin";
import { dateKey } from "@/utils/calendar";

export type PaymentCategory = "upcoming_confirmed" | "completed" | "pending" | "refund" | "expired";

export type PaymentBadgeKey =
  | "upcoming_confirmed"
  | "completed"
  | "pending"
  | "refunded"
  | "partially_refunded"
  | "refund_failed"
  | "expired"
  | "mismatch";

export type PaymentLedgerRow = {
  id: string;
  bookingId: string;
  reference: string;
  guestName: string;
  customerEmail: string;
  roomNumber: string;
  roomName: string;
  mealPlan: string;
  checkIn: string;
  checkOut: string;
  nights: number;
  category: PaymentCategory;
  badgeKey: PaymentBadgeKey;
  amountLKR: number;
  amountPaidLKR: number;
  refundedLKR: number;
  netLKR: number;
  paymentMethodTypes: string[];
  paymentIntentId: string;
  refundId: string;
  paidAt: Date | null;
  refundedAt: Date | null;
  expiresAt: Date | null;
  createdAt: Date | null;
  activityTime: number;
};

export type PaymentSummary = {
  grossReceivedLKR: number;
  netReceivedLKR: number;
  paidCount: number;
  completedLKR: number;
  completedCount: number;
  upcomingLKR: number;
  upcomingCount: number;
  pendingLKR: number;
  pendingCount: number;
  totalRefundedLKR: number;
  refundCount: number;
  refundFailedCount: number;
};

export const PAYMENT_BADGE_VARIANT: Record<PaymentBadgeKey, BadgeVariant> = {
  upcoming_confirmed: "brand",
  completed: "ok",
  pending: "neutral",
  refunded: "danger",
  partially_refunded: "accent",
  refund_failed: "danger",
  expired: "muted",
  mismatch: "danger",
};

export const PAYMENT_FILTER_OPTIONS: ReadonlyArray<FilterOption> = [
  { value: "all", label: PAYMENTS_TEXT.all },
  ...Object.entries(PAYMENTS_TEXT.categories).map(([value, label]) => ({ value, label })),
];

function isStayCompleted(booking: BookingData | undefined, todayIso: string): boolean {
  if (!booking) return false;
  if (booking.status === "checked_out") return true;
  return Boolean(todayIso && booking.checkOut && booking.checkOut < todayIso);
}

function classifyPayment(
  payment: PaymentData,
  booking: BookingData | undefined,
  todayIso: string,
): { category: PaymentCategory; badgeKey: PaymentBadgeKey; refundedLKR: number } {
  if (payment.status === "refunded") {
    return {
      category: "refund",
      badgeKey: "refunded",
      refundedLKR: payment.refundedLKR || payment.amountPaidLKR || payment.amountLKR,
    };
  }
  if (payment.status === "partially_refunded") {
    return {
      category: "refund",
      badgeKey: "partially_refunded",
      refundedLKR: payment.refundedLKR || booking?.refundLKR || 0,
    };
  }
  if (payment.status === "refund_failed" || booking?.refundStatus === "failed") {
    return { category: "refund", badgeKey: "refund_failed", refundedLKR: payment.refundedLKR };
  }
  if (payment.status === "mismatch") {
    return { category: "expired", badgeKey: "mismatch", refundedLKR: payment.refundedLKR };
  }
  if (payment.status === "expired") {
    return { category: "expired", badgeKey: "expired", refundedLKR: 0 };
  }
  if (payment.status === "pending") {
    if (booking?.status === "cancelled") {
      return { category: "expired", badgeKey: "expired", refundedLKR: 0 };
    }
    return { category: "pending", badgeKey: "pending", refundedLKR: 0 };
  }
  if (payment.status === "paid") {
    if (booking?.refundStatus === "done" && booking.refundLKR > 0) {
      const refundedLKR = payment.refundedLKR || booking.refundLKR;
      const isPartial = refundedLKR < (payment.amountPaidLKR || payment.amountLKR);
      return {
        category: "refund",
        badgeKey: isPartial ? "partially_refunded" : "refunded",
        refundedLKR,
      };
    }
    return isStayCompleted(booking, todayIso)
      ? { category: "completed", badgeKey: "completed", refundedLKR: 0 }
      : { category: "upcoming_confirmed", badgeKey: "upcoming_confirmed", refundedLKR: 0 };
  }
  return { category: "expired", badgeKey: "expired", refundedLKR: payment.refundedLKR };
}

function rowFromPayment(
  payment: PaymentData,
  booking: BookingData | undefined,
  todayIso: string,
): PaymentLedgerRow {
  const { category, badgeKey, refundedLKR } = classifyPayment(payment, booking, todayIso);
  const amountLKR = payment.amountLKR || booking?.totalLKR || 0;
  const amountPaidLKR = payment.amountPaidLKR;
  const netLKR = Math.max(0, amountPaidLKR - refundedLKR);
  const paidAt = payment.paidAt ?? booking?.paidAt ?? null;
  const createdAt = payment.createdAt ?? booking?.createdAt ?? null;
  const activityDate = payment.refundedAt ?? paidAt ?? createdAt;

  return {
    id: payment.id,
    bookingId: payment.bookingId,
    reference: payment.reference || booking?.reference || payment.bookingId,
    guestName: booking?.guestName || "",
    customerEmail: payment.customerEmail,
    roomNumber: booking?.roomNumber || "",
    roomName: booking?.roomName || booking?.roomType || "",
    mealPlan: booking?.mealPlan || "",
    checkIn: booking?.checkIn || "",
    checkOut: booking?.checkOut || "",
    nights: booking?.nights || 0,
    category,
    badgeKey,
    amountLKR,
    amountPaidLKR,
    refundedLKR,
    netLKR,
    paymentMethodTypes: payment.paymentMethodTypes,
    paymentIntentId: payment.paymentIntentId,
    refundId: payment.refundId,
    paidAt,
    refundedAt: payment.refundedAt,
    expiresAt: payment.expiresAt ?? booking?.paymentDeadline ?? null,
    createdAt,
    activityTime: activityDate?.getTime() ?? 0,
  };
}

function rowFromBookingOnly(booking: BookingData, todayIso: string): PaymentLedgerRow {
  let category: PaymentCategory = "expired";
  let badgeKey: PaymentBadgeKey = "expired";
  let amountPaidLKR = 0;
  let refundedLKR = 0;

  if (booking.status === "confirmed") {
    amountPaidLKR = booking.totalLKR;
    const completed = isStayCompleted(booking, todayIso);
    category = completed ? "completed" : "upcoming_confirmed";
    badgeKey = completed ? "completed" : "upcoming_confirmed";
  } else if (booking.status === "payment_pending") {
    category = "pending";
    badgeKey = "pending";
  } else if (booking.status === "cancelled") {
    if (booking.refundStatus === "done" && booking.refundLKR > 0) {
      amountPaidLKR = booking.totalLKR;
      refundedLKR = booking.refundLKR;
      category = "refund";
      badgeKey = booking.refundLKR < booking.totalLKR ? "partially_refunded" : "refunded";
    } else if (booking.refundStatus === "failed") {
      amountPaidLKR = booking.totalLKR;
      category = "refund";
      badgeKey = "refund_failed";
    }
  }

  const activityDate = booking.paidAt ?? booking.createdAt;
  return {
    id: `booking-${booking.id}`,
    bookingId: booking.id,
    reference: booking.reference || booking.id,
    guestName: booking.guestName,
    customerEmail: "",
    roomNumber: booking.roomNumber,
    roomName: booking.roomName || booking.roomType,
    mealPlan: booking.mealPlan,
    checkIn: booking.checkIn,
    checkOut: booking.checkOut,
    nights: booking.nights,
    category,
    badgeKey,
    amountLKR: booking.totalLKR,
    amountPaidLKR,
    refundedLKR,
    netLKR: Math.max(0, amountPaidLKR - refundedLKR),
    paymentMethodTypes: [],
    paymentIntentId: "",
    refundId: "",
    paidAt: booking.paidAt,
    refundedAt: null,
    expiresAt: booking.paymentDeadline,
    createdAt: booking.createdAt,
    activityTime: activityDate?.getTime() ?? 0,
  };
}

/** Joins Stripe `payments` records with `bookings` so every payment and stay-linked charge appears once. */
export function buildPaymentLedger(
  payments: ReadonlyArray<PaymentData>,
  bookings: ReadonlyArray<BookingData>,
  todayIso: string,
): PaymentLedgerRow[] {
  const bookingById = new Map<string, BookingData>(bookings.map((booking) => [booking.id, booking]));
  const seenBookingIds = new Set<string>();
  const rows: PaymentLedgerRow[] = [];

  for (const payment of payments) {
    const booking = bookingById.get(payment.bookingId);
    if (booking) seenBookingIds.add(booking.id);
    rows.push(rowFromPayment(payment, booking, todayIso));
  }

  for (const booking of bookings) {
    if (seenBookingIds.has(booking.id)) continue;
    rows.push(rowFromBookingOnly(booking, todayIso));
  }

  return rows.sort((a, b) => b.activityTime - a.activityTime || a.reference.localeCompare(b.reference));
}

/** Matches rows whose payment activity date falls inside `[fromDate, toDate]` OR whose stay overlaps that range. */
export function matchesPaymentDateRange(row: PaymentLedgerRow, fromDate: string, toDate: string): boolean {
  if (!fromDate && !toDate) return true;
  const activityDate = row.refundedAt ?? row.paidAt ?? row.createdAt;
  const activityIso = activityDate ? dateKey(activityDate) : "";
  const matchesActivity =
    Boolean(activityIso) && (!fromDate || activityIso >= fromDate) && (!toDate || activityIso <= toDate);
  const matchesStay =
    Boolean(row.checkIn && row.checkOut) &&
    (!fromDate || row.checkOut >= fromDate) &&
    (!toDate || row.checkIn <= toDate);
  return matchesActivity || matchesStay;
}

/** Aggregates LKR revenue, completed/upcoming splits, pending amounts, and refunds for the KPI strip. */
export function summarizePayments(rows: ReadonlyArray<PaymentLedgerRow>): PaymentSummary {
  let grossReceivedLKR = 0;
  let paidCount = 0;
  let completedLKR = 0;
  let completedCount = 0;
  let upcomingLKR = 0;
  let upcomingCount = 0;
  let pendingLKR = 0;
  let pendingCount = 0;
  let totalRefundedLKR = 0;
  let refundCount = 0;
  let refundFailedCount = 0;

  for (const row of rows) {
    if (row.amountPaidLKR > 0) {
      grossReceivedLKR += row.amountPaidLKR;
      paidCount += 1;
    }
    if (row.refundedLKR > 0) {
      totalRefundedLKR += row.refundedLKR;
    }
    if (row.category === "completed") {
      completedLKR += row.netLKR;
      completedCount += 1;
    } else if (row.category === "upcoming_confirmed") {
      upcomingLKR += row.netLKR;
      upcomingCount += 1;
    } else if (row.category === "pending") {
      pendingLKR += row.amountLKR;
      pendingCount += 1;
    }
    if (row.badgeKey === "refunded" || row.badgeKey === "partially_refunded") {
      refundCount += 1;
    } else if (row.badgeKey === "refund_failed") {
      refundFailedCount += 1;
    }
  }

  return {
    grossReceivedLKR,
    netReceivedLKR: Math.max(0, grossReceivedLKR - totalRefundedLKR),
    paidCount,
    completedLKR,
    completedCount,
    upcomingLKR,
    upcomingCount,
    pendingLKR,
    pendingCount,
    totalRefundedLKR,
    refundCount,
    refundFailedCount,
  };
}
