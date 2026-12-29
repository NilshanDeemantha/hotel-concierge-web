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

export type GuestIdType = "nic" | "passport" | "driving_license";

export type AdultGuestRegistration = {
  id: string;
  fullName: string;
  idType: GuestIdType;
  idNumber: string;
  nationality: string;
  passportExpiry: string;
  phone: string;
  email: string;
  address: string;
};

export type ChildGuestRegistration = {
  id: string;
  fullName: string;
  ageOrNote: string;
};

export type CheckInRegistration = {
  primaryGuestName: string;
  idType: GuestIdType;
  idNumber: string;
  nationality: string;
  passportExpiry: string;
  phone: string;
  email: string;
  address: string;
  vehicleNumber: string;
  adultsCount: number;
  childrenCount: number;
  adultGuests: AdultGuestRegistration[];
  childGuests: ChildGuestRegistration[];
  keyCardsIssued: number;
  notes: string;
  policyAccepted: boolean;
};

/** Front-desk incidental categories (excluding property damages). */
export type FolioCategory = "minibar" | "laundry" | "extra_service";

export type FrontDeskPaymentMethod = "none" | "cash" | "card_pos";

export type FolioLineItem = {
  id: string;
  category: FolioCategory;
  code: string;
  label: string;
  quantity: number;
  unitPriceLKR: number;
  totalLKR: number;
  paid: boolean;
  paymentMethod: FrontDeskPaymentMethod;
  addedAt: string;
};

export type CheckoutSettlement = {
  extraDiningLKR: number;
  incidentalsLKR: number;
  discountLKR: number;
  discountReason: string;
  totalExtrasLKR: number;
  paidMidStayLKR: number;
  collectedAtCheckoutLKR: number;
  paymentMethod: FrontDeskPaymentMethod;
  paymentReference: string;
  keysReturned: boolean;
  notes: string;
  allPaid: boolean;
};

export type BookingData = {
  id: string;
  reference: string;
  status: string;
  uid: string;
  roomId: string;
  guestName: string;
  roomNumber: string;
  roomName: string;
  roomType: string;
  mealPlan: string;
  checkIn: string;
  checkOut: string;
  nights: number;
  adults: number;
  children: number;
  /** What the guest wants ready in the room, such as "Extra bed". */
  roomRequests: string[];
  totalLKR: number;
  paymentDeadline: Date | null;
  paidAt: Date | null;
  cancelReason: string;
  refundStatus: string;
  refundLKR: number;
  refundPercent: number;
  checkInRegistration: CheckInRegistration | null;
  checkedInAt: Date | null;
  checkedInBy: string;
  folioItems: FolioLineItem[];
  settledDiningIds: string[];
  checkoutSettlement: CheckoutSettlement | null;
  checkedOutAt: Date | null;
  checkedOutBy: string;
  actualCheckOutDate: string;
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
  bookingId: string;
  bookingReference: string;
  meal: string;
  service: string;
  items: DiningItem[];
  totalLKR: number;
  mealPlan: string;
  includedInMealPlan: boolean | null;
  billableLKR: number | null;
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

export type RoomCleaningData = {
  id: string;
  roomId: string;
  roomNumber: string;
  roomName: string;
  checklist: string[];
  videoPath: string;
  durationSeconds: number;
  /** The booking the room was made ready for ("" if none), and what that guest had asked for. */
  bookingReference: string;
  guestName: string;
  requests: string[];
  submittedByName: string;
  submittedAt: Date | null;
};

/** Who cleans a room next; `id` is the room id. */
export type CleaningAssignmentData = { id: string; uid: string; name: string };
