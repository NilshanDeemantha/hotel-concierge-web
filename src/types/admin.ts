import type { ADMIN_PATHS } from "@/constants/routes";

export type AdminSection = keyof typeof ADMIN_PATHS;

export type DayStatus = "booked" | "blocked";
export type AvailabilityAction = DayStatus | "free";

export type DayEntry = {
  status: DayStatus;
  note?: string;
};

/** An ISO calendar date formatted as "YYYY-MM-DD". */
export type DateKey = string;

export type AvailabilityData = {
  id: string;
  roomId: string;
  month: string;
  days: Record<string, DayEntry>;
};

export type AvailabilityRangeErrorCode = "badDates" | "badRange" | "tooLong" | "badNote";

export type BookingData = {
  id: string;
  reference: string;
  status: string;
  uid: string;
  guestName: string;
  roomNumber: string;
  roomName: string;
  roomType: string;
  mealPlan: string;
  checkIn: string;
  checkOut: string;
  nights: number;
  totalLKR: number;
  paymentDeadline: Date | null;
  paidAt: Date | null;
  cancelReason: string;
  refundStatus: string;
  refundLKR: number;
  refundPercent: number;
  createdAt: Date | null;
};

export type PaymentData = {
  id: string;
  bookingId: string;
  uid: string;
  reference: string;
  status: string;
  amountLKR: number;
  amountPaidLKR: number;
  refundedLKR: number;
  currency: string;
  customerEmail: string;
  paymentMethodTypes: string[];
  paymentIntentId: string;
  refundId: string;
  expiresAt: Date | null;
  paidAt: Date | null;
  refundedAt: Date | null;
  createdAt: Date | null;
};

export type DiningItem = {
  name: string;
  course: string;
  priceLKR: number;
  prepMinutes: number;
  specialRequest: string;
};

export type DiningRequestData = {
  id: string;
  reference: string;
  status: string;
  guestName: string;
  roomNumber: string;
  bookingReference: string;
  meal: string;
  service: string;
  items: DiningItem[];
  totalLKR: number;
  prepMinutes: number;
  changeWindowMinutes: number;
  requestedFor: Date | null;
  prepStartAt: Date | null;
  prepStartedAt: Date | null;
  servedAt: Date | null;
  createdAt: Date | null;
};

export type ConversationData = {
  id: string;
  uid: string;
  messageCount: number;
  updatedAt: Date | null;
  /** Xenia could not answer, so a person has to reply. She stays quiet until they do. */
  needsAdmin: boolean;
  /** Summary of what the guest wants, written by Xenia for staff. */
  escalationReason: string;
  escalatedAt: Date | null;
  /** True when archived manually by staff or automatically 2 days after check-out. */
  archived: boolean;
  archivedAt: Date | null;
  archivedReason: string;
  /** The guest wrote on WhatsApp (a booking-only chat that closes once the booking is paid). */
  whatsapp: boolean;
};

export type MessageData = {
  id: string;
  role: string;
  channel?: import("./chat").ChatChannel;
  content: string;
  createdAt: Date | null;
  images: string[];
  payment?: import("./chat").ChatPayment;
  document?: import("./chat").ChatDocument;
  review?: import("./chat").ChatReview;
  voice?: import("./chat").ChatVoice;
};
