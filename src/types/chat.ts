import type { User } from "firebase/auth";
import type { ReviewCategoryEnum, ReviewOptionEnum } from "@/constants/domain";

export type ChatMessageRole = "user" | "assistant" | "staff";

/**
 * A one-time Stripe Checkout link Xenia sent for a booking.
 * `expiresAt` is an ISO timestamp; `status` is set by the server when paid or cancelled unpaid.
 */
export type ChatPayment = {
  url: string;
  expiresAt: string;
  status?: "paid" | "closed";
};

/** A file Xenia sent (e.g. menu PDF), always from our own Storage bucket. */
export type ChatDocument = {
  url: string;
  name: string;
};

/** A guest's voice note in our own Storage bucket; `transcript` is set by the server and shown to staff only. */
export type ChatVoice = {
  url: string;
  transcript?: string;
};

export type ReviewCategory = `${ReviewCategoryEnum}`;
export type ReviewOption = `${ReviewOptionEnum}`;
export type ReviewRatings = Record<ReviewCategory, ReviewOption>;
export type ChatReviewStatus = "pending" | "submitted";

/** Check-out morning Google review invitation attachment written by the server. */
export type ChatReview = {
  bookingId: string;
  reference: string;
  roomName: string;
  roomType: string;
  roomNumber: string;
  mealPlan: string;
  checkIn: string;
  checkOut: string;
  nights: number;
  googleReviewUrl: string;
  status: ChatReviewStatus;
  stars?: number;
  reviewText?: string;
};

export type ReviewSubmissionInput = {
  bookingId: string;
  stars: number;
  ratings: ReviewRatings;
  note: string;
  message: string;
  acknowledgedGoogleReview: boolean;
};

export type ReviewSubmissionResponse = {
  reviewId: string;
  bookingId: string;
  status: "submitted";
  stars: number;
  googleReviewUrl: string;
};

/** Set on messages that came from or were sent to the guest's WhatsApp. */
export type ChatChannel = "whatsapp";

export type ChatMessage = {
  id: string;
  role: ChatMessageRole;
  channel?: ChatChannel;
  text: string;
  createdAt: Date | null;
  images: string[];
  payment?: ChatPayment;
  document?: ChatDocument;
  review?: ChatReview;
  voice?: ChatVoice;
};

export type ChatState = {
  /** undefined = still checking, null = signed out */
  user: User | null | undefined;
  open: boolean;
  setOpen: (open: boolean) => void;
  draft: string;
  setDraft: (draft: string) => void;
  openWithPrompt: (prompt: string) => void;
};
