import { formatCurrency } from "@/utils/format";

export const BOOKINGS_TEXT = {
  empty: "No bookings yet.",
  emptyFilter: "No bookings with this status.",
  filterLabel: "Filter by status",
  all: "All",
  statuses: {
    payment_pending: "Awaiting payment",
    confirmed: "Confirmed",
    cancelled: "Cancelled",
  } as Record<string, string>,
  room: (number: string, name: string, mealPlan?: string) => {
    const label = mealPlan ? BOOKINGS_TEXT.mealPlans[mealPlan] ?? mealPlan : "";
    const roomPart =
      name && name.trim().toLowerCase() !== `room ${number}`.toLowerCase()
        ? `Room ${number} · ${name}`
        : `Room ${number}`;
    return label ? `${roomPart} · ${label}` : roomPart;
  },
  mealPlans: {
    BB: "Bed & Breakfast",
    HB: "Half Board",
    FB: "Full Board",
  } as Record<string, string>,
  stay: (checkIn: string, checkOut: string, nights: number) =>
    `${checkIn} → ${checkOut} · ${nights} ${nights === 1 ? "night" : "nights"}`,
  total: formatCurrency,
  payUntil: (when: string) => `Pay by ${when}`,
  paidOn: (when: string) => `Paid ${when}`,
  refund: (amount: string, percent: number) => `Refund ${amount} (${percent}%)`,
  refundFailed: "Refund failed: refund by hand in Stripe",
  reasons: {
    payment_link_expired: "Payment time ran out",
    payment_failed: "Payment failed",
    guest_request: "Cancelled by the guest",
  } as Record<string, string>,
  booked: (when: string) => `Booked ${when}`,
} as const;
