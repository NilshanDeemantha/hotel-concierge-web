import type { User } from "firebase/auth";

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

export type ChatMessage = {
  id: string;
  role: ChatMessageRole;
  text: string;
  images: string[];
  payment?: ChatPayment;
  document?: ChatDocument;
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
